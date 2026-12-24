---
title: "Unit 1: Basic of Computer Graphics"
subject: "CGM"
semester: 5
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (5IT4-04) Computer Graphics & Multimedia Unit 1 notes: Fundamentals & Terminology, Applications of Computer Graphics, Display Devices (CRT, Color CRT, DVST, LCD/LED/Plasma), Random vs Raster Scan Systems, Graphics Input Devices, and Graphics Software & Standards (GKS, PHIGS, OpenGL)."
topics:
  - "Basic of Computer Graphics & Key Terminology"
  - "Applications of Computer Graphics"
  - "Display Devices (CRT, Color CRT, DVST, Flat-Panel)"
  - "Random Scan vs Raster Scan Systems"
  - "Graphics Input Devices"
  - "Graphics Software & Standards"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Basic of Computer Graphics & Key Terminology

**Computer Graphics** is the creation, storage, manipulation, and rendering of visual images and geometric models using computers. It bridges data/geometry and visual perception:
- **Interactive Computer Graphics**: User dynamically controls image content, structure, and appearance via input devices (e.g., CAD, video games, GUIs).
- **Non-Interactive (Passive) Computer Graphics**: User has no control over the rendered output (e.g., static charts, pre-rendered movies).

### Essential Terminology
- **Pixel (Picture Element)**: Smallest addressable dot on a display screen.
- **Resolution**: Maximum number of distinguishable points per unit area or total pixels ($W \times H$, e.g., $1920 \times 1080$).
- **Aspect Ratio**: Ratio of horizontal to vertical points (or width to height) needed to produce equal-length lines (e.g., $16:9$, $4:3$).
- **Frame Buffer (Refresh Buffer)**: Dedicated memory storing intensity/color values of all screen pixels. With $b$ bits per pixel (color depth), total colors $= 2^b$, and:
  $$\text{Frame Buffer Size} = W \times H \times b \text{ bits} = \frac{W \times H \times b}{8} \text{ bytes}$$

---

## 2. Applications of Computer Graphics

1. **CAD / CAM (Computer-Aided Design & Manufacturing)**: Designing buildings, automobiles, aircraft, and VLSI circuits using interactive 2D/3D wireframes and solids.
2. **Presentation & Business Graphics**: Bar charts, pie charts, line graphs, and dashboards for summarizing financial and statistical data.
3. **Entertainment, Animation & VFX**: Movies, 3D animated films, video games, and special effects.
4. **Education & Training Simulators**: Flight simulators, driving simulators, and surgical trainers for safe, repeatable practice.
5. **Medical & Scientific Visualization**: CT/MRI 3D reconstructions, molecular modeling, weather maps, and fluid-flow visualization.
6. **Virtual Reality (VR) & Augmented Reality (AR)**: Immersive 3D environments and real-world overlays.
7. **Graphical User Interfaces (GUIs)**: Windows, icons, menus, and pointing devices (WIMP).

---

## 3. Display Devices

### A. Cathode Ray Tube (CRT)
- **Working**: A heated **cathode** emits electrons, focused by a **focusing anode** and accelerated toward a **phosphor-coated screen** via high voltage.
- **Control Grid**: Controls beam intensity (brightness) by varying negative voltage.
- **Deflection System**: Magnetic deflection coils (or electrostatic plates) steer the beam horizontally and vertically.
- **Persistence**: Time for phosphor glow to decay to $10\%$ of initial brightness (low persistence $\to$ animation, needs $60+\text{ Hz}$ refresh; high persistence $\to$ static displays).

### B. Color CRT Monitors
1. **Beam-Penetration Method** *(used in Random-Scan)*:
   - Screen coated with two phosphor layers: **Red** (outer) and **Green** (inner).
   - Slow electrons excite only Red; fast electrons penetrate to Green; intermediate speeds produce **Orange** and **Yellow** ($4$ colors total). Low cost, limited colors.
2. **Shadow-Mask Method** *(used in Raster-Scan)*:
   - Each pixel has a **triad** of **Red, Green, and Blue (RGB)** phosphor dots.
   - **Three electron guns** pass through tiny holes in a **shadow-mask metal grid** positioned just behind the screen so each gun strikes only its corresponding color dot. Produces millions of colors.

### C. Direct-View Storage Tube (DVST)
- Uses a **primary gun** (writes image onto a fine **storage mesh grid**) and a **flood gun** (continuously floods screen with low-energy electrons to keep pattern visible).
- **Pros**: Flicker-free even for complex scenes, no refresh buffer needed.
- **Cons**: Cannot selectively erase (must flash-erase entire screen), no color/animation support.

### D. Flat-Panel Displays
Thin, lightweight, low-power displays categorized into two types:
- **Emissive Displays** *(convert electrical energy directly into light)*:
  - **Plasma Panel (Gas-Discharge)**: Neon gas trapped between glass plates with vertical/horizontal electrodes glows when ionized.
  - **LED / OLED**: Matrix of Light-Emitting Diodes (OLED uses self-emissive organic layers, offering high contrast and flexible screens without backlights).
- **Non-Emissive Displays** *(modulate external/backlight illumination)*:
  - **LCD (Liquid Crystal Display)**: Uses twisted nematic liquid crystals sandwiched between polarizing filters; applying voltage untwists crystals to block or pass light (driven by **Active-Matrix TFT**).

---

## 4. Random Scan and Raster Scan Systems

### Random-Scan (Vector / Calligraphic) Systems
- The electron beam is directed **only** to the screen areas where lines/curves are to be drawn.
- Picture definitions are stored as line-drawing commands in a **Refresh Display File (Display List)**.
- **Pros**: High resolution, smooth lines (no staircasing/jaggies), ideal for line-art/CAD.
- **Cons**: Cannot display realistic shaded scenes; flickers if line count is very high.

### Raster-Scan Systems
- The electron beam sweeps the entire screen **row by row (scan lines)** from top to bottom.
- Picture is stored as a grid of pixel values in a **Frame Buffer**; a **Video Controller** reads it to modulate the beam.
- **Horizontal Retrace**: Beam returns from right end of one scan line to left start of next (beam turned off).
- **Vertical Retrace**: Beam returns from bottom-right to top-left at end of frame.
- **Interlaced Scanning**: Draws odd scan lines in first pass, even lines in second pass (halves flicker at same bandwidth).

| Feature | Random-Scan Display | Raster-Scan Display |
| :--- | :--- | :--- |
| **Scanning Pattern** | Beam follows only geometric paths | Sweeps entire screen top-to-bottom |
| **Memory Buffer** | **Display File** (drawing commands) | **Frame Buffer** (pixel bitmaps) |
| **Resolution & Lines** | High resolution, smooth lines | Lower resolution, **staircase (aliasing)** on diagonals |
| **Realistic Shading** | Poor (wireframes only) | Excellent (millions of colors, textures, shading) |
| **Cost** | Expensive | Inexpensive (standard monitors/TVs) |

---

## 5. Graphics Input Devices

- **Keyboards**: Text/command entry and function keys.
- **Mouse / Trackball / Spaceball**: 2D relative positioning (mouse/trackball) and 6-DOF 3D navigation (spaceball).
- **Joystick**: Lever-based directional/rate control (simulators, games).
- **Digitizer / Graphics Tablet**: Stylus + pressure-sensitive pad for accurate freehand drawing and tracing.
- **Touch Panels**: Optical, capacitive, or resistive touch overlays for direct selection.
- **Light Pen**: Photosensitive stylus that detects electron beam arrival on CRT to report screen coordinates.
- **Image Scanners & Data Gloves**: Digitizing physical photos/documents and capturing hand/finger gestures in VR.

---

## 6. Graphics Software & Standards

### Coordinate Pipeline
Objects pass through a standard sequence of coordinate systems:
$$\text{Modeling (Local)} \to \text{World} \to \text{Viewing} \to \text{Normalized Device (NDC: } [0,1] \text{ or } [-1,1]\text{)} \to \text{Device (Screen Pixels)}$$

### Graphics Software & Standards
Graphics standards ensure portability of graphics programs across different hardware and OSes:
1. **GKS (Graphical Kernel System)**: First ISO/ANSI international 2D graphics standard (later extended to GKS-3D).
2. **PHIGS (Programmer's Hierarchical Interactive Graphics System)**: Extension of GKS supporting hierarchical 3D modeling, transformations, and rapid dynamic scene updates.
3. **Core**: Early 3D graphics standard proposed by ACM SIGGRAPH.
4. **OpenGL (Open Graphics Library)**: Industry-standard, cross-platform, hardware-accelerated 2D/3D API (derived from SGI's IrisGL), along with modern descendants **WebGL** and **Vulkan** (and Microsoft's **DirectX**).
5. **CGI & CGM**: **Computer Graphics Interface** (device-level) and **Computer Graphics Metafile** (file format for exchanging vector/raster graphics).

---

## 7. Solved Numerical Example

**Example (Frame Buffer Size):** Calculate the frame buffer size (in MB) required for a $1920 \times 1080$ raster display with $24$-bit true color (RGB, $8$ bits per channel).
- Total pixels $= 1920 \times 1080 = 2,073,600\text{ pixels}$.
- Bits per pixel $= 24\text{ bits} = 3\text{ bytes}$.
- Memory required $= 2,073,600 \times 3\text{ bytes} = 6,220,800\text{ bytes} = \frac{6,220,800}{1024 \times 1024} \approx \mathbf{5.93\text{ MB}}$.
