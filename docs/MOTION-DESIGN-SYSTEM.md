# Motion design system

Motion explains what changed or where a surface came from. The primary heading and project image render immediately. No site entry loader delays reading.

| Token | Value | Use |
| --- | --- | --- |
| Press | 110 ms | Action confirmation at 0.985 scale |
| Control | 170 ms | Colour, border, arrow and result feedback |
| Menu | 210 ms | Disclosure and backdrop transitions |
| Card | 250 ms | Fine-pointer lift, border and image zoom |
| Dialog | 270 ms | Native dialogs, drawer exit and FAQ size |
| Reveal | 480 ms | Once-only supporting-content entry |
| Hero | 650 ms | Supporting label, copy, actions and project caption |
| Stagger | 75 ms | Up to two steps of delay for related elements |
| Standard | `cubic-bezier(.4,0,.2,1)` | Default interpolation |
| Enter | `cubic-bezier(.22,1,.36,1)` | Supporting content and spatial transitions |
| Exit | `cubic-bezier(.4,0,1,1)` | Dialog fade |

- Use `motion.css` for tokens, CSS transitions and feedback. Buttons and links retain visible focus. Hover movement is limited to fine pointers. Selection and open states use native semantics or ARIA state.
- `useReveal` shares one Intersection Observer for each public marketing surface. Elements start visible. Entries below the initial viewport may move 12 px and fade from 80% once. Scroll, focus and unsupported APIs leave content readable. Cancel active effects on unmount, hidden tab and reduced-motion preference changes.
- Navigation menus use an inert closed panel. Native dialogs handle focus containment and restoration. Where supported, discrete CSS transitions keep closing surfaces visually present during exit. Older engines use immediate dismissal.
- FAQ answers use native details markup. The content interpolates open size in compatible browsers, with immediate native toggles as fallback. This is the intentional exception to avoiding layout animation.
- The catalogue uses pressed states for filter chips, a shared mobile filter dialog and small visual feedback when categories change. Typed search updates directly. Synchronous catalogue data has no loading skeleton.
- Project detail navigation uses anchor links. RAG and agriculture workflow steps surface an explanatory note when selected. The gallery retains keyboard and explicit image controls.
- The enquiry form shows pending feedback only during a request. A request lock prevents a duplicate send. Inline confirmation is tied to a successful HTTP response.
- Reduced motion removes spatial animation and smooth scrolling. State changes, focus, filtering and modal functionality continue. Admin quick search opens immediately for keyboard work.
- Prefer transform and opacity. Skeleton animation runs for a limited number of cycles during actual loading. Avoid continuous hero animation, per-frame React state and moving numeric values on admin pages.

Browser behaviour references. [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · [HTML dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) · [Details content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content)
