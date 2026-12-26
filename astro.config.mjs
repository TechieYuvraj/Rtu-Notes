import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Wrap every markdown <table> in a horizontally scrollable container so wide
// tables stay readable on phones (scroll instead of crushing columns).
function rehypeWrapTables() {
  return (tree) => {
    const walk = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child && child.type === 'element' && child.tagName === 'table') {
          node.children[i] = {
            type: 'element',
            tagName: 'div',
            properties: {
              className: ['table-scroll'],
              role: 'region',
              tabIndex: 0,
              'aria-label': 'Table, scroll sideways to see more',
            },
            children: [child],
          };
        } else {
          walk(child);
        }
      }
    };
    walk(tree);
  };
}

// Group solved-PYQ "Q.N ..." paragraphs and their answers into styled
// question/answer blocks. Runs at the hast level AFTER rehype-katex, so all
// math is already rendered; standalone answer equations that got glued onto the
// question line (no blank line in the source) are lifted onto their own centered
// line, making questions and answers clearly separable and readable on mobile.
function rehypePyqBlocks() {
  const textOf = (node) => {
    if (!node) return '';
    if (node.type === 'text') return node.value;
    if (Array.isArray(node.children)) return node.children.map(textOf).join('');
    return '';
  };
  const isEl = (n, tag) => !!n && n.type === 'element' && (!tag || n.tagName === tag);
  const classes = (n) => (n && n.properties && n.properties.className) || [];
  const hasClass = (n, c) => Array.isArray(classes(n)) && classes(n).includes(c);
  const isKatex = (n) => isEl(n) && (hasClass(n, 'katex') || hasClass(n, 'katex-display'));
  const isBlankText = (n) => n.type === 'text' && !n.value.trim();

  const firstEl = (n) => (n.children || []).find((c) => c.type === 'element');
  // "Q.1", "Q-1", "Q 1" ... — a digit must follow, so "Q-Learning" never matches.
  const QRE = /^Q\s*[.\-]?\s*\d/;
  const isHeading = (n) => isEl(n) && /^h[1-6]$/.test(n.tagName);
  // Format A: a bold paragraph "**Q.N ...**" (answer often glued on after it).
  const isQuestionPara = (n) => {
    if (!isEl(n, 'p')) return false;
    const f = firstEl(n);
    return isEl(f, 'strong') && QRE.test(textOf(f).trim());
  };
  // Format B: a heading "#### Q.N ..." followed by an "**Answer:**" block.
  const isQuestionHeading = (n) =>
    isEl(n) && /^h[3-6]$/.test(n.tagName) && QRE.test(textOf(n).trim());
  const isQuestion = (n) => isQuestionPara(n) || isQuestionHeading(n);
  const isBoundary = (n) => !n || isQuestion(n) || isEl(n, 'hr') || isHeading(n);

  // Drop a leading "**Answer:**" label from an answer (the card adds its own).
  const stripAnswerLabel = (blocks) => {
    const bi = blocks.findIndex((b) => !isBlankText(b));
    if (bi === -1 || !isEl(blocks[bi], 'p')) return blocks;
    const kids = blocks[bi].children;
    const fi = kids.findIndex((c) => c.type === 'element' || (c.type === 'text' && c.value.trim()));
    if (fi === -1 || !isEl(kids[fi], 'strong') || !/^answer\s*:?\s*$/i.test(textOf(kids[fi]).trim())) return blocks;
    kids.splice(fi, 1);
    while (kids.length) {
      const c = kids[0];
      if ((c.type === 'text' && /^[\s:]*$/.test(c.value)) || isEl(c, 'br')) { kids.shift(); continue; }
      break;
    }
    if (!kids.length) blocks.splice(bi, 1);
    return blocks;
  };

  // Split the inline remainder of a question paragraph into block children,
  // breaking on source line breaks; a line that is a single equation becomes a
  // centered, scrollable equation block.
  const inlineToBlocks = (nodes) => {
    const blocks = [];
    let seg = [];
    const flush = () => {
      while (seg.length && isBlankText(seg[0])) seg.shift();
      while (seg.length && isBlankText(seg[seg.length - 1])) seg.pop();
      if (!seg.length) return;
      const nonBlank = seg.filter((n) => !isBlankText(n));
      if (nonBlank.length === 1 && isKatex(nonBlank[0])) {
        blocks.push({
          type: 'element',
          tagName: 'div',
          properties: { className: ['pyq-eq'] },
          children: [nonBlank[0]],
        });
      } else {
        blocks.push({ type: 'element', tagName: 'p', properties: {}, children: seg.slice() });
      }
      seg = [];
    };
    for (const n of nodes) {
      if (n.type === 'text' && n.value.includes('\n')) {
        const parts = n.value.split('\n');
        parts.forEach((p, i) => {
          if (i > 0) flush();
          if (p) seg.push({ type: 'text', value: p });
        });
        continue;
      }
      seg.push(n);
    }
    flush();
    return blocks;
  };

  // Block-level tags that must break an answer's inline flow.
  const BLOCK = new Set(['ul', 'ol', 'pre', 'blockquote', 'table', 'div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'figure']);
  const isBlockEl = (n) => isEl(n) && BLOCK.has(n.tagName);

  // Split mixed inline/block answer content into clean block-level children.
  const splitAnswer = (nodes) => {
    const out = [];
    let inline = [];
    const flushInline = () => { if (inline.length) { out.push(...inlineToBlocks(inline)); inline = []; } };
    for (const n of nodes) {
      if (isBlockEl(n)) { flushInline(); out.push(n); }
      else inline.push(n);
    }
    flushInline();
    return out;
  };

  // Wrap the leading "Q.N" of a question header in its own span so it can be
  // emphasised. Works whether the text sits bare or inside a <strong>.
  const QNUM = /^(Q\s*[.\-]?\s*\d+)([\s\S]*)$/;
  const wrapQNum = (nodes) => {
    if (!Array.isArray(nodes) || !nodes.length) return false;
    let idx = 0;
    while (idx < nodes.length && nodes[idx].type === 'text' && !nodes[idx].value.trim()) idx++;
    const first = nodes[idx];
    if (!first) return false;
    if (first.type === 'text') {
      const m = first.value.match(QNUM);
      if (!m) return false;
      const span = { type: 'element', tagName: 'span', properties: { className: ['qa-num'] }, children: [{ type: 'text', value: m[1] }] };
      nodes.splice(idx, 1, span, { type: 'text', value: m[2] });
      return true;
    }
    if (first.type === 'element' && Array.isArray(first.children)) return wrapQNum(first.children);
    return false;
  };

  // Format C: an ordered list under a "PART" heading whose items are
  // "**question/topic** answer" pairs (e.g. Engineering Physics PYQs). Rendered
  // as the same cards as A/B, with Q numbers injected from the list position.
  const liToCard = (li, num) => {
    const kids = li.children || [];
    const si = kids.findIndex((c) => c.type === 'element' || (c.type === 'text' && c.value.trim()));
    if (si === -1 || !isEl(kids[si], 'strong')) return null;
    const qChildren = [{ type: 'text', value: `Q.${num} ` }, kids[si]];
    wrapQNum(qChildren);
    const answer = splitAnswer(kids.slice(si + 1));
    const children = [
      { type: 'element', tagName: 'div', properties: { className: ['qa-question'] }, children: qChildren },
    ];
    if (answer.length) {
      children.push({ type: 'element', tagName: 'div', properties: { className: ['qa-answer'] }, children: answer });
    }
    return { type: 'element', tagName: 'div', properties: { className: ['qa-item'] }, children };
  };

  const transformPartLists = (parent) => {
    const kids = parent.children;
    const out = [];
    let changed = false;
    let lastHeading = null;
    for (const n of kids) {
      if (isHeading(n)) lastHeading = n;
      if (isEl(n, 'ol') && lastHeading && /part/i.test(textOf(lastHeading))) {
        const lis = (n.children || []).filter((c) => isEl(c, 'li'));
        const cards = lis.map((li, idx) => liToCard(li, idx + 1));
        if (lis.length && cards.every(Boolean)) {
          out.push(...cards);
          changed = true;
          continue;
        }
      }
      out.push(n);
    }
    if (changed) parent.children = out;
    return changed;
  };

  const transformLevel = (parent) => {
    const kids = parent.children;
    const out = [];
    let i = 0;
    while (i < kids.length) {
      const node = kids[i];
      if (!isQuestion(node)) { out.push(node); i++; continue; }

      let qContent;
      let answer;
      if (isQuestionPara(node)) {
        const strongIdx = node.children.findIndex((c) => isEl(c, 'strong'));
        qContent = [node.children[strongIdx]];
        answer = inlineToBlocks(node.children.slice(strongIdx + 1));
      } else {
        qContent = node.children.slice();
        answer = [];
      }
      wrapQNum(qContent);

      i++;
      while (i < kids.length && !isBoundary(kids[i])) { answer.push(kids[i]); i++; }
      // Drop a redundant <hr> that only separates this card from the next question.
      if (isEl(kids[i], 'hr') && isQuestion(kids[i + 1])) i++;

      answer = stripAnswerLabel(answer);

      const qProps = { className: ['qa-question'] };
      if (node.properties && node.properties.id) qProps.id = node.properties.id;

      const children = [
        { type: 'element', tagName: 'div', properties: qProps, children: qContent },
      ];
      if (answer.length) {
        children.push({ type: 'element', tagName: 'div', properties: { className: ['qa-answer'] }, children: answer });
      }
      out.push({ type: 'element', tagName: 'div', properties: { className: ['qa-item'] }, children });
    }
    parent.children = out;
  };

  // On PYQ pages, drop the leading intro (everything before the first exam-paper
  // heading) and all <hr> divider lines, for a cleaner, denser page.
  const stripIntroAndRules = (root) => {
    let kids = root.children;
    const firstPaper = kids.findIndex(
      (n) => isEl(n, 'h2') && !/^overview$/i.test(textOf(n).trim())
    );
    if (firstPaper > 0) kids = kids.slice(firstPaper);
    root.children = kids.filter((n) => !isEl(n, 'hr'));
  };

  return (tree) => {
    let isPyq = false;
    const process = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      if (node.children.some(isQuestion)) { transformLevel(node); isPyq = true; return; }
      if (transformPartLists(node)) { isPyq = true; return; }
      for (const c of node.children) if (c.type === 'element' || c.type === 'root') process(c);
    };
    process(tree);
    if (isPyq) stripIntroAndRules(tree);
  };
}

export default defineConfig({
  site: 'https://rtunotes.in',
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeWrapTables, rehypePyqBlocks],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
