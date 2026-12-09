# Design system

Shiksha Source’s public site uses a pale blue hero, navy project frames and bold blue actions. The library tab frames a real project screenshot. Topic pages move from a compact title and explanatory copy to tools, examples and next steps. The design borrows Scaler’s hierarchy and alternating surfaces. It uses Shiksha Source’s own logo, interface evidence and copy. [Scaler](https://www.scaler.com/)

| Token | Value or rule |
| --- | --- |
| Brand and hover | `#1646D8` and `#1038B4` |
| Navy and accent | `#101B35` and `#DFE8FF` |
| Canvas and surface | `#F5F7FC` and `#FFFFFF` |
| Text, secondary, muted | `#101828`, `#475467`, `#5D687A` |
| Borders and focus | `#DCE3EF` and `#2557E5` |
| Success, warning, error | `#15803D`, `#925700`, `#B91C1C` |
| Type | Self-hosted Plus Jakarta Sans. Fluid H1 32–64 px, H2 28–42 px, cards 20–24 px, body 16–18 px, support 14 px and editable text at least 16 px. |
| Layout | Content width 75 rem, responsive gutters, 14 px card corners, 8 px control corners, 44 px minimum for primary touch controls. |
| Responsive layout | Cards fit available space. Editorial columns split at 48 rem, homepage split at 58 rem, full desktop navigation at 74 rem. |

Use `design-system.css` for tokens and shared cards, buttons and native dialog surfaces. `marketing.css` governs editorial layout, breadcrumbs, forms, category controls and status labels. `motion.css` centralizes movement and feedback. The admin workspace keeps denser text and scrollable tables.

- **Navigation.** Use real links for destinations and buttons with expanded state for menu toggles. Keep a direct contact route and a single prominent enquiry action.
- **Cards.** Title and project status are visible before interaction. Use a repository screenshot for an evidenced interface. Use text-led cards for a proposal or a listing without a verified screenshot.
- **Forms.** Use visible labels, native input types and inline live feedback. Preserve the enquiry API payload and show requests as sent only after a successful reply.
- **Icons.** Use existing Lucide outline icons for public navigation, cues and controls. Decorative icons are hidden from assistive technology.
- **States.** Distinguish keyboard focus with an outline, category selection with text and an underline, and proposal status with an explicit written label.

See [motion design system](MOTION-DESIGN-SYSTEM.md) for timings and state transitions.
