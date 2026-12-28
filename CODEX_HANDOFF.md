# MDHI local handoff
Branch: mdhi-web-optimization-261228. All work remains uncommitted.

## Completed branch work
- FAQ page with 12 initial-HTML answers and matching JSON-LD; quotation panel and Contact link; shared header/footer entries; FAQ under Contact.
- Unique page descriptions and canonical links, homepage geographic signal and descriptive links, full contact address.
- Shared MDHI visual tokens and Cookie Preferences presentation; existing analytics and consent JavaScript preserved.

## Latest pass
- User-pasted real aerial PNG exported to images/mdhi-taicang-steel-yard-aerial-clean-{1920,1280,768}.webp. Real img, srcset, sizes, width/height, supplied alt; restrained desktop overlay and uncropped mobile image above text.
- Shared theme now uses warm off-white navigation text, antique gold active underline, gold primary buttons (#C6A15B / #171717), lighter hover; actual current section marked in initial HTML.
- Desktop zero-width floated menu container corrected; original tab padding retained. Mobile menu gutters corrected.
- Cookie Preferences is a full-width slim bottom bar; text left and equal Reject/Accept buttons right, compact stacked mobile version, footer spacing while visible.
- Batch image audit used 25-thumbnail contact sheets, source/hash deduplication, reviewed mapping and scripted changes. See IMAGE_ALT_AUDIT.md and IMAGE_ALT_AUDIT.json. Earlier uncertain-image lists are superseded.

## Verification
- Homepage and FAQ at 1440, 1024, 768 and 390 pixels: visible navigation, no label overlap or horizontal scrolling after container fix.
- FAQ desktop/mobile hero reviewed visually; 12 answers and JSON-LD match; gold button without underline. No new page errors during final preview.
- Cookie first visit, Accept, Reject, reload, footer reopen and change preference verified desktop/mobile. Bar height approximately 90px desktop and 178px mobile at tested widths.
- All 23 public root HTML pages retain exactly one G-GDC34QEKTX config and tag, default then stored-choice update before config. js/cookies.js unchanged.
- Gold CTA text contrast approximately 7.4:1 normal and 9.4:1 hover (exact values recorded in tool verification output).
- Pre-existing Contact-page scrollSlider error is outside this pass.

## Exact next step
Review the uncommitted changes in GitHub Desktop. Restore or identify missing images/com1.jpg on mdhisvc.html; it is the only truly unidentifiable image. No replacement asset, certificate validity or project identity was invented. Do not commit, push, merge or deploy without instruction.
