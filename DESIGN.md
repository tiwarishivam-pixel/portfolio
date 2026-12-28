---
name: Shivam Tiwari Portfolio
description: Daylight Studio portfolio with a white and light-blue field, real project proof, and a persistent theme toggle.
colors:
  bg: "#ffffff"
  bg-wash: "#e7f3ff"
  surface: "#f7fbff"
  ink: "#10263c"
  muted: "#2d5270"
  line: "#c5ddf2"
  accent: "#1f6fad"
  dark-bg: "#071422"
  dark-ink: "#eef6ff"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Segoe UI, sans-serif"
    fontSize: "clamp(3rem, 8vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  none: "0px"
spacing:
  page: "20px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "44px"
---

# Design System: Shivam Tiwari Portfolio

## Overview

**Creative North Star: "Daylight Studio"**

The portfolio is a bright working studio: white ground, a light-blue WebGL field, and real project proof. Dark theme keeps the same structure with a deep blue ground. The old plain white editorial page is the anti-reference.

**Key Characteristics:**
- White and light-blue light theme, deep blue dark theme
- Real portrait and project screenshots lead
- Square controls, thin blue borders, no decorative cards-as-ornament

## Colors

Light theme is white with light-blue wash. Dark theme inverts the same roles.

### Primary
- **Studio Ink** (#10263c): headings, primary buttons, and body emphasis on the light theme.

### Neutral
- **Paper White** (#ffffff): page ground.
- **Light Blue Wash** (#e7f3ff): alternate sections and the hero field.
- **Muted Blue** (#2d5270): supporting copy.
- **Line Blue** (#c5ddf2): borders.

## Typography

**Display Font:** Bricolage Grotesque
**Body Font:** Source Sans 3

Display is used for the name, section titles, and project titles. Body copy stays in Source Sans 3.

## Layout

Content sits in a max-width 72rem column with 20px side padding, 32px from the medium breakpoint. Sections use generous vertical padding. The hero fills the first viewport and ends with three project links.

## Elevation & Depth

The system is mostly flat. Depth comes from the WebGL field, tonal washes, and 1px borders. The sticky nav uses a light backdrop blur.

## Shapes

Corners are square. Borders are 1px. Media frames keep a 16:10 crop.

## Components

### Buttons
- **Primary:** ink fill, paper text, 44px height, square corners.
- **Ghost:** transparent fill, ink border.

### Navigation
Sticky top bar with name, section links, theme toggle, and contact action. Mobile collapses links behind Menu and keeps the theme toggle visible.

### Signature Component
The hero WebGL field reacts to the pointer. Reduced motion hides the canvas and leaves the static light-blue fallback.

## Do's and Don'ts

### Do:
- **Do** keep the real portrait visible in the hero on desktop and mobile, with the photo background removed so the cutout sits on the page.
- **Do** persist the theme choice and keep both themes readable.
- **Do** fall back to the screenshot or placeholder when a project `video` field is empty.

### Don't:
- **Don't** publish a phone number or home address.
- **Don't** add Instagram or the retired X handle.
- **Don't** feature Web3 projects.
