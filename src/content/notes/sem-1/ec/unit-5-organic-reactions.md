---
title: "Unit 5: Organic Reactions & Introduction of Drugs"
subject: "EC"
semester: 1
year: 1
unitNumber: 5
description: "Complete RTU 1st Year (1FY2-03/2FY2-03) Engineering Chemistry Unit 5 notes: Organic Reaction Mechanisms (SN1, SN2, Electrophilic Aromatic Substitution, Free Radical Halogenation, Elimination E1/E2 & Dehydration, Electrophilic/Free Radical/Nucleophilic Addition, Carbocation & Free Radical Rearrangements) and Drugs (Synthesis, Properties & Uses of Aspirin and Paracetamol)."
topics:
  - "Substitution Reactions (SN1, SN2, EAS, Free Radical)"
  - "Elimination Reactions & Dehydration of Alcohols"
  - "Addition Reactions in Alkenes & Carbonyls"
  - "Carbocation & Free Radical Rearrangements"
  - "Drugs: Aspirin & Paracetamol"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Substitution Reactions

A **Substitution Reaction** replaces an atom or group in a molecule with another atom or group.

### A. Nucleophilic Substitution ($\text{S}_\text{N}1$ vs. $\text{S}_\text{N}2$)

| Feature | $\text{S}_\text{N}1$ (Unimolecular) | $\text{S}_\text{N}2$ (Bimolecular) |
| :--- | :--- | :--- |
| **Mechanism** | **Two-step** via planar **carbocation** intermediate | **Single-step (concerted)** via pentacoordinate transition state |
| **Rate Law** | $\text{Rate} = k[\text{R-X}]$ (1st order) | $\text{Rate} = k[\text{R-X}][\text{Nu}^-]$ (2nd order) |
| **Stereochemistry** | **Racemization** (50% retention + 50% inversion) | **100% Walden Inversion** (backside attack) |
| **Substrate Reactivity** | $3^\circ > 2^\circ > 1^\circ > \text{CH}_3\text{X}$ | $\text{CH}_3\text{X} > 1^\circ > 2^\circ > 3^\circ$ (steric hindrance) |
| **Favored Solvent & Nu** | Polar **protic** solvent ($\text{H}_2\text{O}, \text{ROH}$); weak nucleophile | Polar **aprotic** solvent (acetone, DMSO); strong nucleophile |

### B. Electrophilic Aromatic Substitution (EAS) in Benzene
Benzene ($\pi$-electron rich) undergoes substitution rather than addition to preserve **aromaticity**:
1. **Generation of Electrophile ($\text{E}^+$)**: e.g., Nitration ($\text{HNO}_3 + \text{H}_2\text{SO}_4 \to \text{NO}_2^+$), Halogenation ($\text{Cl}_2 + \text{AlCl}_3 \to \text{Cl}^+$), Friedel–Crafts Alkylation ($\text{RCl} + \text{AlCl}_3 \to \text{R}^+$).
2. **Formation of Arenium Ion ($\sigma$-complex)**: Electrophile attacks benzene ring (rate-determining slow step, temporary loss of aromaticity).
3. **Loss of Proton ($\text{H}^+$)**: Base ($\text{HSO}_4^- / \text{AlCl}_4^-$) removes $\text{H}^+$, restoring aromaticity ($\text{C}_6\text{H}_5\text{-E}$).

### C. Free Radical Halogenation of Alkanes
Example: $\text{CH}_4 + \text{Cl}_2 \xrightarrow{h\nu} \text{CH}_3\text{Cl} + \text{HCl}$:
1. **Initiation**: Homolytic cleavage of $\text{Cl-Cl}$ by UV light ($h\nu$) $\to 2\text{Cl}^\bullet$.
2. **Propagation**:
   - $\text{CH}_4 + \text{Cl}^\bullet \longrightarrow \text{CH}_3^\bullet + \text{HCl}$
   - $\text{CH}_3^\bullet + \text{Cl}_2 \longrightarrow \text{CH}_3\text{Cl} + \text{Cl}^\bullet$
3. **Termination**: Radical recombination ($\text{Cl}^\bullet + \text{Cl}^\bullet \to \text{Cl}_2$, $\text{CH}_3^\bullet + \text{CH}_3^\bullet \to \text{C}_2\text{H}_6$, $\text{CH}_3^\bullet + \text{Cl}^\bullet \to \text{CH}_3\text{Cl}$).

---

## 2. Elimination Reactions

**Elimination** removes two atoms/groups from adjacent carbons ($\alpha, \beta$-elimination) to form a $\pi$-bond (alkene).

### A. Elimination in Alkyl Halides ($\text{E}1$ and $\text{E}2$)
- **$\text{E}2$ (Bimolecular, 1-step)**: Strong base (e.g., alc. $\text{KOH}$) removes $\beta$-$\text{H}$ simultaneously as $\text{X}^-$ leaves via **anti-periplanar** transition state. $\text{Rate} = k[\text{R-X}][\text{Base}]$.
- **$\text{E}1$ (Unimolecular, 2-step)**: Slow ionization forms a **carbocation**, followed by fast $\beta$-proton loss. $\text{Rate} = k[\text{R-X}]$.
- **Saytzeff (Zaitsev) Rule**: In dehydrohalogenation, the **more substituted (more stable) alkene** is the major product (e.g., 2-bromobutane + alc. $\text{KOH} \to$ **but-2-ene** major, but-1-ene minor).

### B. Dehydration of Alcohols
Alcohols heated with conc. $\text{H}_2\text{SO}_4$ ($170^\circ\text{C}$) or $\text{Al}_2\text{O}_3$ ($350^\circ\text{C}$) lose $\text{H}_2\text{O}$ via an $\text{E}1$ carbocation mechanism:
$$\text{CH}_3\text{-CH}_2\text{-OH} \xrightarrow{\text{conc. }\text{H}_2\text{SO}_4,\ 170^\circ\text{C}} \text{CH}_2\text{=CH}_2 + \text{H}_2\text{O}$$
- *Reactivity Order*: $3^\circ > 2^\circ > 1^\circ$ alcohols (follows carbocation stability; carbocation rearrangement can occur).

---

## 3. Addition Reactions

### A. Electrophilic Addition in Alkenes
$\pi$-bond electrons attack an electrophile ($\text{H}^+$ or $\text{Br}^+$) to form a carbocation intermediate, followed by nucleophilic attack:
- **Markovnikov's Rule**: When an unsymmetrical reagent ($\text{HX}$) adds to an unsymmetrical alkene, the **negative part ($\text{X}^-$) attaches to the carbon with fewer hydrogens** (proceeds via the more stable $2^\circ/3^\circ$ carbocation):
  $$\text{CH}_3\text{-CH=CH}_2 + \text{HBr} \longrightarrow \text{CH}_3\text{-CH(Br)-CH}_3 \quad (\text{2-Bromopropane, Major})$$

### B. Free Radical Addition in Alkenes (Peroxide / Kharasch Effect)
In the presence of **organic peroxides ($\text{ROOR}$)**, **$\text{HBr}$** (only $\text{HBr}$, not $\text{HCl}$ or $\text{HI}$) adds to unsymmetrical alkenes in an **Anti-Markovnikov** fashion via a more stable $2^\circ$ **free radical** intermediate:
$$\text{CH}_3\text{-CH=CH}_2 + \text{HBr} \xrightarrow{\text{ROOR}} \text{CH}_3\text{-CH}_2\text{-CH}_2\text{Br} \quad (\text{1-Bromopropane, Major})$$

### C. Nucleophilic Addition in Aldehydes and Ketones
The carbonyl group ($\text{C}^{\delta+}\text{=O}^{\delta-}$) is polarized; a nucleophile ($\text{CN}^-, \text{HSO}_3^-, \text{RMgX}$) attacks the electrophilic carbonyl carbon, shifting $\pi$-electrons to oxygen, followed by protonation:
$$\text{R}_2\text{C=O} + \text{HCN} \xrightarrow{\text{OH}^-} \text{R}_2\text{C(OH)(CN)} \quad (\text{Cyanohydrin})$$
- *Reactivity*: **Aldehydes $>$ Ketones** (less steric hindrance and lower $+I$ electron-donating effect in aldehydes).

---

## 4. Rearrangement Reactions

### A. Carbocation Rearrangement
Less stable carbocations ($1^\circ$ or $2^\circ$) spontaneously rearrange to **more stable carbocations ($2^\circ$ or $3^\circ$)** via a **$1,2$-hydride shift ($\text{H}^-$)** or **$1,2$-alkyl/methyl shift ($\text{CH}_3^-$)**:
$$\text{CH}_3\text{-CH(CH}_3\text{)-CH}_2^+\ (1^\circ) \xrightarrow{1,2\text{-H}^-\text{ shift}} \text{CH}_3\text{-C}^+\text{(CH}_3\text{)-CH}_3\ (3^\circ,\text{ more stable})$$
*(Example: Dehydration of 3,3-dimethylbutan-2-ol yields 2,3-dimethylbut-2-ene via $1,2$-methyl shift.)*

### B. Free Radical Rearrangement
Free radicals also undergo rearrangement (especially **$1,2$-aryl/phenyl shifts** or **allylic shifts**) to form a more stable conjugated or higher-substituted radical, though $1,2$-alkyl/hydride shifts are far less common in radicals than in carbocations. Example: $\text{Ph-C(CH}_3)_2\text{-CH}_2^\bullet \to \text{Ph-CH}_2\text{-C}^\bullet\text{(CH}_3)_2$ (via $1,2$-phenyl shift through a bridged spiro radical intermediate).

---

## 5. Introduction to Drugs: Aspirin & Paracetamol

A **Drug** is a chemical substance of low molecular mass that interacts with biological macromolecular targets to produce a therapeutic response (diagnosis, prevention, or treatment of disease).
- **Analgesics**: Relieve pain without causing loss of consciousness.
- **Antipyretics**: Lower elevated body temperature (fever).

### A. Aspirin (Acetylsalicylic Acid)
- **Synthesis**: Prepared by **acetylation of Salicylic Acid** with **Acetic Anhydride** in the presence of a few drops of conc. $\text{H}_2\text{SO}_4$ (or $\text{H}_3\text{PO}_4$):
  $$\text{Salicylic Acid} + (\text{CH}_3\text{CO})_2\text{O} \xrightarrow{\text{H}_2\text{SO}_4} \text{Aspirin (Acetylsalicylic Acid)} + \text{CH}_3\text{COOH}$$
- **Properties**: White crystalline solid, slightly soluble in water, soluble in alcohol/alkali; melting point $\approx 135^\circ\text{C}$; hydrolyzes slowly in moist air to give a vinegar odor.
- **Uses**: **Analgesic** (headache, body ache), **Antipyretic** (fever), **Anti-inflammatory** (arthritis), and **Anti-platelet / blood thinner** (low-dose aspirin prevents heart attacks and strokes). *(Caution: Can cause gastric irritation/ulcers on empty stomach.)*

### B. Paracetamol (Acetaminophen / $N$-acetyl-$p$-aminophenol)
- **Synthesis**: Prepared by **acetylation of $p$-Aminophenol** with **Acetic Anhydride** (in glacial acetic acid):
  $$p\text{-Aminophenol } (\text{HO-C}_6\text{H}_4\text{-NH}_2) + (\text{CH}_3\text{CO})_2\text{O} \longrightarrow \text{Paracetamol } (\text{HO-C}_6\text{H}_4\text{-NHCOCH}_3) + \text{CH}_3\text{COOH}$$
- **Properties**: White odorless crystalline powder, bitter taste, sparingly soluble in cold water, soluble in hot water/ethanol; melting point $\approx 169^\circ\text{C}$.
- **Uses**: Widely used **Antipyretic** and **Analgesic** (fever, headache, toothache, post-vaccination pain). Safe for patients with gastric ulcers (no significant stomach irritation, unlike aspirin), though overdose causes liver toxicity.

---

## Quick Exam Revision Checklist

- **Substitution**: $\text{S}_\text{N}1$ ($3^\circ$, racemization, carbocation) vs $\text{S}_\text{N}2$ ($1^\circ$, inversion, concerted); EAS (arenium ion); Free radical halogenation (Initiation–Propagation–Termination).
- **Elimination**: **Saytzeff rule** (more substituted alkene); Dehydration of alcohols ($3^\circ > 2^\circ > 1^\circ$).
- **Addition**: Markovnikov ($\text{HX}$) vs Anti-Markovnikov (**$\text{HBr} + \text{ROOR}$**); Carbonyl nucleophilic addition ($\text{Aldehydes} > \text{Ketones}$).
- **Rearrangement**: $1,2$-hydride / methyl shift in carbocations ($1^\circ \to 3^\circ$); $1,2$-phenyl shift in free radicals.
- **Drugs**: **Aspirin** = Salicylic acid + Acetic anhydride; **Paracetamol** = $p$-Aminophenol + Acetic anhydride.
