# Animation verification report

## Motion audit and implementation

The baseline used Tailwind, CSS transitions and keyframes, native dialogs, smooth anchor scrolling and recurring skeleton pulses. Framer Motion was installed in the existing manifest, but the new interactions use browser APIs. Dependency manifests retain the same dependency sets and the lockfile is unchanged.

| Surface | Verified interaction design | Main files |
| --- | --- | --- |
| Shared public and admin controls | Motion tokens, pressed states, fine-pointer feedback, responsive transitions and global reduced motion | `src/motion/motion.css`, `src/index.css`, `src/design-system.css` |
| Public navigation and overlays | Header sentinel, active-link underline, disclosure and drawer transitions, focus transfer, Escape and backdrop dismissal | `src/components/NavBar.jsx`, `src/components/navigation.css`, `src/components/ui/Dialog.jsx`, `src/motion/openDialogFrom.js`, `src/components/ChatWidget.jsx` |
| Homepage, topics, services, guides | Immediately readable hero with supporting entrance, one-time lower-section reveals, native FAQ expansion and an interactive five-step process | `src/pages/Homepage.jsx`, `src/components/marketing/Marketing.jsx`, `src/components/marketing/marketing.css`, `src/motion/useReveal.js` |
| Catalogue and detail pages | Category state and result feedback, mobile filters, detail anchors, interactive RAG and agriculture workflows, project gallery focus and keyboard controls | `src/pages/PublicPage.jsx`, `src/components/marketing/ProjectInteractions.jsx`, `src/content/projects.js` |
| Navigation, enquiry and account | Normal scroll restoration and anchors, pending and confirmed form states, reduced existing transitions on auth and profile controls | `src/App.jsx`, `src/motion/NavigationScroll.jsx`, `src/components/CustomProject.jsx`, `src/pages/{LogIn,SignUp,Profile}.jsx` |
| Admin workspace | Sidebar transform transition, shortcut search opens immediately, bounded table skeletons during loading | `src/admin/components/{AdminSidebar,AdminHeader,GlobalSearchModal,common/DataTable}.jsx` |

Content stays in the HTML and animation never determines whether a heading, link, answer or control exists. The reveal observer starts effects only on below-the-fold entries, and stops them on preference change, hidden tab and unmount. Image on-screen previews keep reserved dimensions. Admin live values remain stable rather than counting up.

## Interaction evidence

- [Desktop technology disclosure](ui-preview/motion-desktop-technology-menu.jpg)
- [FAQ answer open](ui-preview/motion-faq-expanded.jpg)
- [Process step selected](ui-preview/motion-process-step.jpg)
- [Mobile filter dialog](ui-preview/motion-mobile-filters.jpg)
- [Mobile RAG workflow](ui-preview/motion-mobile-workflow.jpg)
- [Mobile project image gallery](ui-preview/motion-mobile-gallery.jpg)

See timing, compatibility fallbacks and accessibility decisions in the [motion design system](MOTION-DESIGN-SYSTEM.md).

## Browser and accessibility results

- **Chrome and Playwright WebKit.** Passed the motion suite for desktop disclosure, ArrowDown and Escape, sticky header state, FAQ toggles, process selection, mobile filters, project workflow selection, gallery arrows and Escape, focus restoration and reduced motion.
- **Microsoft Edge.** Passed a focused rendering, keyboard disclosure and route-navigation smoke check. The full Edge interaction suite did not complete.
- **Mobile emulation.** Passed native touch navigation from the homepage to a topic in WebKit with an iPhone device profile and Chrome with an Android device profile. Physical iOS Safari and Android devices remain untested.
- **Firefox.** The Playwright Firefox binary failed to initialise its temporary profile, including after using an explicit writable test folder. No Firefox regression result is available.
- **Visual motion.** Chrome observed a below-the-fold reveal complete and stay finished on re-entry. Fine-pointer hover moved a topic card 4 px and kept the link visible. Mobile form focus remained visible in its capture. [Card hover](ui-preview/motion-technology-card-hover.jpg) · [Enquiry focus](ui-preview/master-enquiry-form-after-mobile.jpg)
- **Public regression.** Eight viewport widths from 320 to 1920 px produced zero page overflow on eight public page types. Axe reported zero violations across 16 desktop and mobile checks. Screen-reader and physical-device verification remain release checks.
- **Server integrity.** The same 41 indexable routes retained their metadata, crawlable content and internal links after motion. Native disclosure, workflow and form states did not alter project or account data. Confirmed form feedback was exercised with isolated 201 and 503 responses.
- **Build and lint.** Production build passed. ESLint reported 38 errors and 12 warnings, compared with 40 errors and 12 warnings at the start. No type-check or test scripts are configured.

## Performance

Mobile Lighthouse 13.6.0 ran locally on the public homepage before motion and on the combined final production build. The starting measurement here is the already prerendered content and SEO build, before the motion work.

| Metric | Before motion | Final build |
| --- | ---: | ---: |
| Lighthouse performance | 97 | 97 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 2.61 s | 2.57 s |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 33 ms | 8 ms |

The final LCP was 0.07 s above the 2.5 s target in this lab run. The discovery audit confirmed the hero image was eager, high priority and discoverable in the initial HTML.

The hero H1 and image are present on first paint, with a smaller source selected on mobile. Lighthouse is a lab result. Field INP and stable 60 FPS on representative physical devices remain unmeasured.
