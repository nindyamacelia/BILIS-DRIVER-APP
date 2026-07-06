Bilis Tracker — Driver App
UI/UX Design Prompt for Designer

Project Context
You are designing the Bilis Tracker Driver App — a Flutter mobile application used exclusively by campus shuttle drivers at UIN Syarif Hidayatullah Jakarta. The app has a single purpose: let drivers start/end their shift and update seat occupancy while their phone broadcasts GPS to passengers in real time.
The experience must feel effortless for someone operating a vehicle. Think of it as the intersection of Notion's calm, distraction-free UI and a utility tool used in the field. Nothing decorative that isn't functional. Nothing complex that can be simple.

Design Direction
Philosophy

"One screen. One job. Zero confusion."

Inspired by Notion's approach: generous white space, a quiet typographic hierarchy, neutral surfaces, and color used only to signal meaning — not decoration. Everything the driver needs is visible at a glance. Nothing they don't need is on screen.
Tone
Calm · Trustworthy · Institutional · Clean · Utilitarian with warmth

Brand Color System
UIN Syarif Hidayatullah Jakarta's official brand color is light blue, symbolizing knowledge, depth, and peace. Build the entire palette around this.
TokenHexUsage--primary#1A73C8Primary CTAs, shift active state, links--primary-light#E8F3FCActive state backgrounds, subtle tints--primary-dark#0D5AA7Pressed states, headings--surface#FFFFFFCard and screen backgrounds--surface-2#F7F9FBApp background, secondary surfaces--border#E2E8EEDividers, card borders--text-primary#1A1F2EMain body text, labels--text-secondary#6B7280Supporting labels, metadata--text-disabled#B0B8C1Placeholder, off-state text--success#16A34AAVAILABLE seat status--warning#D97706FILLING UP seat status--danger#DC2626FULL seat status, errors--white#FFFFFFButton labels on filled backgrounds
Rules:

Blue (--primary) appears only on interactive or meaningful elements — the shift toggle, active indicators, links.
Never use blue as a background fill for large surfaces.
Status colors (green / amber / red) appear only in the seat badge. Nowhere else.
All other UI is near-white, light grey, and dark grey.


Typography
RoleTypefaceWeightSizeApp wordmark / large shift labelPlus Jakarta SansBold (700)28–32spSection headingsPlus Jakarta SansSemiBold (600)18–20spBody / labelsInterRegular (400)14–16spSupporting / metadataInterRegular (400)12–13spStatus badge textInterSemiBold (600)11spNumeric counter (seat count)Plus Jakarta SansBold (700)48sp
Rules:

Line height: 1.5× for body, 1.2× for headings.
Letter spacing: 0 for body, +0.5px for uppercase labels (e.g. badge text, section titles).
Never exceed 3 type sizes on a single screen.


Screens to Design
Deliver high-fidelity mockups (light mode) for the following screens. Dark mode variants are a bonus, not required for v1.

Screen 1 — Login
Layout: Vertically centered, single-column. Logo at top, form in the middle.
Elements:

UIN Bilis Tracker logo lockup at the top (wordmark + small bus icon or UIN light blue geometric mark).
Page title: "Driver Login" in Plus Jakarta Sans Bold.
Two fields: Employee ID and Password (show/hide toggle on password).
Primary CTA button: "Log In" — full width, --primary fill, white label, 14px border radius, 56px height.
Quiet footer: "Bilis Tracker · UIN Syarif Hidayatullah Jakarta" in small grey text.

Rules:

Input fields: --surface background, --border border (1.5px), soft corner radius (10px), label above field (not floating).
Error state: red border + small error message below the field. No popup/modal.
No "Register" or "Forgot Password" link — accounts are admin-managed. Keep screen clean.


Screen 2 — Home / Shift Screen (OFF SHIFT state)
This is the default screen after login.
Layout: Vertical stack. No bottom navigation bar — everything is on this one screen. Top bar, shift section, seat section, status section.
Elements:
Top Bar:

Left: "Bilis Tracker" wordmark (small, --text-secondary).
Right: Driver avatar initials or icon + driver name. Tapping opens a simple profile/logout sheet.

Shift Toggle Card:

Full-width card, --surface background, subtle shadow (0 1px 4px rgba(0,0,0,0.08)), 16px corner radius, 20px internal padding.
Label above button: "Shift Status" in small uppercase secondary text.
Large button: "START SHIFT" — full width inside card, 72px height, 12px corner radius.
OFF state styling: --surface-2 background, --border border (1.5px), --text-disabled label. Not prominent — it's inactive.
Below button: quiet metadata row — assigned route name and bus number in --text-secondary.

Seat Occupancy Card:

Same card style as above.
Label: "Seat Occupancy" uppercase secondary.
Counter display: "—  /  20" (dashes when off shift, total capacity shown).
＋ and － buttons: circular, 52px diameter, --border stroke, --text-disabled icon. Visually disabled (not interactive when off shift).
Seat badge: "—" grey pill below the counter.

Live Status Card:

Compact. Three-column grid of status items: GPS Signal · Transmitting · Speed.
Each item: icon on top (16px), value below, label below value. Muted styling — this is informational only.


Screen 3 — Home / Shift Screen (ON SHIFT state)
Same layout as Screen 2 with these changes:
Shift Toggle Card (active):

Button: "ON SHIFT — TAP TO END" — --primary background, white label, slight glow or inner shadow.
A shift timer counts up below the button: "00:14:32" in Plus Jakarta Sans Mono-style, --primary color, medium weight.

Seat Occupancy Card (active):

Counter: "12 / 20" — the numerator "12" is large (48sp Plus Jakarta Sans Bold, --text-primary), the " / 20" is smaller (22sp, --text-secondary).
＋ and － buttons: fully active. ＋ has --primary-light fill. － has standard surface fill.
Seat badge below counter — one of three states:

StateLabelBackgroundText0–49% fullAVAILABLE#DCFCE7 (light green)#16A34A50–89% fullFILLING UP#FEF3C7 (light amber)#D9770690–100% fullFULL#FEE2E2 (light red)#DC2626
Badge is a pill shape: 8px corner radius, 6px vertical padding, 14px horizontal padding, SemiBold 11sp uppercase.
Live Status Card (active):

GPS: green pulsing dot + "Strong".
Transmitting: green pulsing dot + "Live".
Speed: "32 km/h".


Screen 4 — End Shift Confirmation (Bottom Sheet)
Triggered when driver taps the ON SHIFT button.
Layout: Bottom sheet, slides up. 24px top corner radius. 40px tall drag handle. White background.
Elements:

Icon: a simple bus illustration or stop icon (32px, --primary).
Title: "End your shift?" — Plus Jakarta Sans SemiBold 20sp.
Body: "The bus will be removed from the passenger map." — Inter Regular 14sp --text-secondary.
Two buttons stacked vertically:

"End Shift" — --danger fill, white label, full width.
"Keep Driving" — no fill, --border border, --text-primary label, full width.


16px gap between buttons.


Screen 5 — Shift History
Accessed from the driver profile menu.
Layout: Simple list page with a top bar.
Elements:

Top bar: back arrow + "Shift History" title.
List of shift rows. Each row:

Left: date in "Mon, 2 Jun" format (SemiBold) + route name below (small, secondary).
Right: duration (e.g. "1h 42m") in --primary SemiBold + start–end time below (small, secondary).
Divider line between rows.


Empty state: centered illustration + "No shifts yet" message.


Screen 6 — Error / Connection Lost Banner
Non-blocking banner that slides in from the top.
Elements:

--warning amber left border (4px) on a white card.
Warning icon (16px) + message text: "Connection lost — retrying…" in Inter Regular 14sp.
Auto-dismisses when connection is restored. No close button needed.


Spacing & Layout System
Use an 8px base grid throughout.
TokenValueScreen horizontal padding20pxCard internal padding20pxGap between cards16pxSection label to content8pxButton height (primary)56–72pxBorder radius (cards)16pxBorder radius (buttons)12pxBorder radius (inputs)10pxBorder radius (badge/pill)8px

Component Rules
Cards

Background: --surface (#FFFFFF)
Border: none (use shadow instead)
Shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 8px rgba(0,0,0,0.04)
Corner radius: 16px
Internal padding: 20px

Buttons

Primary (CTA): --primary fill · white label · 12px radius · 56px min height · no border.
Secondary: --surface fill · --border 1.5px border · --text-primary label.
Destructive: --danger fill · white label.
Disabled: --surface-2 fill · --border border · --text-disabled label. Do NOT use opacity to disable — change colors explicitly.

Input Fields

Background: --surface
Border: --border 1.5px, 10px radius
Focus border: --primary 2px
Label: above field, Inter SemiBold 13sp --text-secondary
Placeholder: --text-disabled
Error: --danger 1.5px border + 12sp error message below

Status Badge (Seat)

Pill shape, 8px radius
SemiBold 11sp, all-caps, letter-spacing +0.5px
Colors per the table in Screen 3 above
No icon — text only


Iconography

Use Phosphor Icons (Regular weight, 20px default, 24px for primary actions).
Stroke only — no filled icons except for active/selected states.
Icons must always be paired with a text label on buttons. Never icon-only for core actions.


Motion & Microinteractions
Keep animations minimal and purposeful. Drivers are in a vehicle.
InteractionAnimationShift toggle ON → OFFButton color fade (200ms ease-out)Shift timerText updates every second, no animationSeat counter changeNumber scales from 1.0 → 1.12 → 1.0 (80ms spring)Badge state changeCrossfade background + text color (150ms)Bottom sheet openSlide up from bottom (280ms ease-out)Error bannerSlide down from top (200ms ease-out), auto-hide fade (300ms)Live transmitting dotCSS pulse animation, 1.5s loop, soft glow in --success
No page transitions with complex effects. Simple fade or slide-in is sufficient.

Accessibility Requirements

Minimum tap target: 48 × 48dp for all interactive elements.
Color contrast: ≥ 4.5:1 for all body text; ≥ 3:1 for large text and UI components.
Never convey state by color alone — always pair color with a text label (e.g., the seat badge says "FULL", not just red).
Focus states: --primary 2px outline on all interactive elements for keyboard/switch navigation.
Text must scale gracefully up to 200% without layout breaking.


Deliverables Expected from Designer
DeliverableFormatComponent libraryFigma (Auto Layout, design tokens, variants)All 6 screens — light modeFigma frames at 390 × 844px (iPhone 14 baseline)Android adaptation360 × 800px variant for key screensInteractive prototypeFigma — Login → Home (off shift) → On Shift → End Shift flowDesign tokens fileJSON or Figma Tokens plugin exportHandoff notesPer-component spacing, radius, shadow values for Flutter developer

What to Avoid

No gradients on backgrounds or buttons (flat color only).
No shadows that are too heavy or dramatic — subtle elevation only.
No decorative illustrations inside functional screens (login is the only exception with a logo mark).
No more than 3 font sizes per screen.
Do not use blue for non-interactive elements.
No bottom navigation bar — this app is one screen deep.
Do not use card-within-card nesting more than one level deep.
No micro-copy that is longer than 1 line for labels.


Reference & Inspiration
SourceWhat to borrowNotionInformation density, quiet typographic hierarchy, generous whitespace, minimal colorLinearCard elevation, subtle shadow system, clean status indicatorsApple MapsClear at-a-glance live data, status colorsUIN Jakarta website (uinjkt.ac.id)Official light blue, institutional tone