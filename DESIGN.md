---
name: Maximum Justice Cybersecurity
description: Executive decision evidence for humans and machine-readable context for agents.
colors:
  dossier-paper: "#f1eee5"
  paper-bright: "#fffdf7"
  carbon-ink: "#14231f"
  soft-ink: "#31443e"
  file-rule: "#b8beb3"
  cobalt-action: "#2457ff"
  vermilion-review: "#e85236"
  signal-approved: "#b9ed5f"
  blue-wash: "#e5eaff"
typography:
  display:
    fontFamily: "Arial Narrow, Aptos Display, Arial, sans-serif"
    fontSize: "clamp(3rem, 5.8vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Arial Narrow, Aptos Display, Arial, sans-serif"
    fontSize: "clamp(2.7rem, 5vw, 5.5rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Aptos, Segoe UI, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Aptos, Segoe UI, Arial, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "0.14em"
rounded:
  squared: "0"
spacing:
  page-gutter: "clamp(20px, 4.6vw, 76px)"
  section: "clamp(72px, 10vw, 150px)"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-action}"
    textColor: "{colors.paper-bright}"
    rounded: "{rounded.squared}"
    padding: "14px 19px"
  button-dark:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.paper-bright}"
    rounded: "{rounded.squared}"
    padding: "14px 19px"
  button-light:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.squared}"
    padding: "14px 19px"
---

# Design System: Maximum Justice Cybersecurity

## Overview

**Creative North Star: "The Decision Dossier"**

The MJC web system treats intelligence and assurance as evidence in an executive file, not as features on a generic cybersecurity dashboard. Its authority comes from hierarchy, rules, status language, and specific decision artifacts. The result is institutional without feeling bureaucratic, technical without hacker imagery, and modern without hiding human accountability.

The world is primarily bone, carbon, and cobalt, with vermilion reserved for review or gaps and signal green reserved for constrained positive states. Rectangular geometry, file tabs, labeled stamps, strong ruled bands, and oversized condensed type create continuity from the first viewport through resources and agent discovery.

**Key Characteristics:**

- Evidence is visible, labeled, and reconstructable.
- The first interaction names an action rather than a vague platform promise.
- Current, demonstration, advisory, preserved, and owner-review states remain distinguishable.
- The same public truth is available in semantic HTML and structured machine-readable files.

## Colors

The palette uses a full-page field strategy rather than scattered accent decoration.

### Primary

- **Decision Cobalt** (`colors.cobalt-action`): primary actions, inspected method emphasis, large headline emphasis, and assurance section fields.
- **Carbon Ink** (`colors.carbon-ink`): primary type, navigation chrome, dossiers, leadership states, and dark institutional fields.

### Secondary

- **Review Vermilion** (`colors.vermilion-review`): visible review, gaps, exceptions, and illustrative-file markings. It must not be used as a fear or urgency device.
- **Signal Green** (`colors.signal-approved`): final actions, constrained positive states, and high-contrast highlights on carbon fields.

### Neutral

- **Dossier Paper** (`colors.dossier-paper`): default page ground and evidence-space texture.
- **Bright Paper** (`colors.paper-bright`): raised files, navigation fields, and light buttons.
- **Soft Ink** (`colors.soft-ink`): body copy and secondary explanatory text.
- **File Rule** (`colors.file-rule`): table, section, and file dividers.
- **Inspection Wash** (`colors.blue-wash`): selected content and dossier surfaces where cobalt needs a lower-intensity field.

**The Evidence-Color Rule.** A status color must always carry a text label. Never communicate gap, hold, current, or review state by color alone.

## Typography

**Display Font:** Arial Narrow with Aptos Display and Arial fallbacks  
**Body Font:** Aptos with Segoe UI and Arial fallbacks  
**Label Font:** Body stack in uppercase, tracked weight

The display face is compressed, forceful, and editorial. Body copy stays neutral and readable. Labels use size, tracking, and case to communicate file metadata rather than pretending that monospace makes the product technical.

### Hierarchy

- **Display** (`typography.display`): first-view thesis and high-level closing statements.
- **Headline** (`typography.headline`): major section and pathway headings.
- **Body** (`typography.body`): explanatory copy with a maximum practical measure of roughly 72 characters.
- **Label** (`typography.label`): document labels, column headings, file metadata, status terms, and route indexes.

**The Type Is the Evidence Rule.** Do not add an eyebrow where the heading already carries the thought. The document label is reserved for file metadata, capability family, or section identity.

## Layout

The homepage uses a wide horizontal system with a maximum working width of 1500px and the `page-gutter` token. The desktop hero divides the offer and evidence example into asymmetric columns. Below 1180px, the page becomes a deliberate vertical file and navigation becomes a Menu control. At mobile widths, major action rows and tables become single-column content without changing their labels or meaning.

Section rhythm alternates dense evidence fields with quieter editorial statements. Large sections use the `section` spacing token, while controls and labels cluster tightly enough to read as one file entry.

**The One Dossier Rule.** Every new section must preserve the reading order from claim or capability, to proof or evidence boundary, to action. Decorative card grids must not interrupt that sequence.

## Elevation & Depth

The system is flat by default. Depth appears as a hard, offset structural shadow where it identifies a file layer: the decision dossier uses `14px 14px 0 var(--cobalt)`, the Brain window uses `18px 18px 0 #2d433b`, and a button state uses a `4px 4px 0 var(--ink)` response. These shadows represent offset evidence sheets rather than floating surfaces.

No diffuse glow, glass panel, or zero-offset colored halo is part of the system.

### Named Rules

**The Sheet Offset Rule.** An offset shadow must attach to a file, frame, or action transition. If it cannot explain relationship or state, remove it.

## Shapes

The shape language is square and institutional. Major evidence regions use one-pixel rules and no rounded corners. Status marks and file stamps are compact rectangular labels. The navigation, buttons, and dossier use the same squared form, keeping interaction consistent with the evidence-file metaphor.

The only deliberate softness comes from the paper texture and text contrast; it is not expressed through pill containers or floating rounded cards.

## Components

### Buttons

- **Shape:** Square; `rounded.squared`.
- **Primary:** Cobalt field with bright-paper text and `14px 19px` padding.
- **Dark:** Carbon field with bright-paper text.
- **Light:** Bright-paper field with carbon text and a one-pixel border.
- **Hover / Focus:** Actions move up and left by two pixels and gain a hard four-pixel offset sheet. Keyboard focus uses a three-pixel cobalt outline.

### Capability Pathways

Three adjacent keyboard-operable tabs represent Intelligence, Assurance, and Leadership. The selected path reverses to carbon and bright paper. Below it, a single active panel explains capability, current scope, and two actions; the other panels remain hidden rather than duplicating content.

### Decision Dossier

The signature component is a bordered evidence file containing a header, recommendation, ordered review steps, explicit status labels, and an AI Trust Decision Record output band. Demonstration content must be visibly labeled illustrative.

### Capability Register

Use ruled rows with four semantic cells: capability, relationship, public status, and action. Status is a compact rectangular text mark. Each action remains inside a proper table cell on every viewport.

### Navigation

Desktop navigation is a horizontal institutional masthead. At 1180px and below, the same destinations move into an explicit Menu control. Escape closes the menu and returns focus to its trigger.

### Brain Window

The public demo frame uses a dark window bar with a visible fictional-data state, a real iframe, and a note that identifies the data and privacy boundary immediately beneath it.

## Do's and Don'ts

### Do:

- **Do** show a capability status and evidence boundary before making a broader capability implication.
- **Do** preserve visible human-authority language near consequential AI and Brain demonstrations.
- **Do** use hard file rules, labels, large type, and field color to distinguish sections.
- **Do** keep machine-readable versions of public capabilities synchronized with the visual page.
- **Do** use the dossier form for decision examples, review stages, records, and provenance.

### Don't:

- **Don't** use hacker photography, neon terminal chrome, floating glass, generic gradient cards, or fear-based urgency.
- **Don't** present illustrative recommendation data as an actual customer decision.
- **Don't** remove status labels and rely on color alone.
- **Don't** describe CORE, TrustMap, or future capabilities as current production offerings without owner-confirmed evidence.
- **Don't** replace human approval with autonomous-action language.
- **Don't** change public domains, DNS, email, analytics receipt, or production release from visual work alone.
