# Learning resource registry

Resource cards share a title, description, category, type and tags. Internal cards carry a canonical path. External cards carry an exact reviewed URL. Third-party records also include credit, publication state, verification date and embedding policy. Unverified difficulty and licensing use an empty value.

| Type | Built-in resources | Publishing source |
| --- | ---: | --- |
| Interactive courses | 4 | Reviewed third-party registry |
| Cheat sheets | 20 | Versioned original content |
| Virtual labs | 7 | Versioned original content and simulations |
| Roadmaps | 8 | Versioned original content |
| Technical documentation | 28 | Official documentation registry |

The Developer Resources library combines these 67 entries with supplemental published reference cards from the existing admin resource manager. Search matches title, technology, description and tags. Type, technology, source, verified difficulty and bookmark filters can be combined. The library shows up to 24 results at a time and sends keyboard focus to the next result when more are revealed. Verified difficulty currently applies to the supplied Designed to Scale lesson.

To add a reference destination, verify its source and exact URL and register it in `catalog.js`. Public cards use a reviewed destination key and enforce HTTPS, no credentials and no custom port. For new external courses, also record the credit, restrictions, last check date and an original illustration. Verify unique IDs and paths before building.
