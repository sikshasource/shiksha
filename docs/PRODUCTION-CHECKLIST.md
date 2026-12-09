# Production checklist

- [ ] Confirm the configured public origin and production DNS. Regenerate prerendered HTML and the sitemap if the public domain changes.
- [ ] After deployment approval, verify Netlify serves generated HTML at canonical URLs and returns a single 301 for each alias and a 404 for missing pages. Check both slash variants, case variants and HTTP-to-HTTPS behaviour.
- [ ] Confirm any Search Console verification at the host or DNS level survives deployment. Submit the sitemap and inspect the homepage, a category, a guide and a project URL. Check Google-selected canonicals and review coverage for aliases, noindex pages and soft 404s.
- [ ] Validate sample JSON-LD in Schema.org Validator and validate eligible Google markup separately.
- [ ] Have the owner review the privacy and project terms information. Confirm applicable retention, requests for data corrections, third-party processors, IP arrangements and project support terms before treating these pages as formal business policies.
- [ ] Verify the current phone, Instagram and WhatsApp details. Send an authorised test enquiry with a designated test account and confirm receipt and response routing. Test live Firebase Google sign-in and admin access separately.
- [ ] Confirm the supported services, documentation formats, hardware availability and project example permissions. Keep unverified concepts labelled as proposals.
- [ ] Run Lighthouse under representative staging conditions. Check Core Web Vitals in Search Console after field data becomes available. Complete an iOS and Android physical-device check and assistive technology smoke test.
- [ ] Resolve inherited lint errors or track them with a release decision. Keep the production build and the public browser checks green.
