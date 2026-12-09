# Third-party course attribution

Checked in Chrome on 27 November 2026. All four links returned HTTP 200 and rendered the intended destinations. Each site displayed a design credit for Dilum Sanjaya. The cards retain that credit and point to the designer's public profile. [Dilum Sanjaya](https://x.com/DilumSanjaya)

| Resource and destination | Observed framing headers |
| --- | --- |
| [Learn Arduino project](https://learn-arduino-red.vercel.app/#project) | No X-Frame-Options or Content-Security-Policy response header observed |
| [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) | X-Frame-Options: DENY |
| [Electronics 101 RGB lesson](https://electronics-101-six.vercel.app/rgb) | No X-Frame-Options or Content-Security-Policy response header observed |
| [Designed to Scale, Latency & Throughput step 6](https://designed-to-scale.vercel.app/#/latency-throughput/6) | X-Frame-Options: SAMEORIGIN |

No public licensing or explicit embedding permission was located on the inspected course screens. An absent header does not grant permission. The hub uses original card illustrations and descriptions and opens each original course with an HTTPS link, a new tab and noopener/noreferrer. The hub tracks its own bookmarks and recent links in browser storage. Course-specific progress stays with the originating site.

Designed to Scale labels the specific linked lesson Beginner. Other course difficulty labels are unset. Recheck the links, source attribution, relevant permissions and difficulty metadata when updating the registry.
