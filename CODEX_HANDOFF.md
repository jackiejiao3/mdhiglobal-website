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

## Homepage branch synchronization — 2026-12-28
- Starting optimization commit: a3e3364. Source branch: mdhi-homepage-products-261112 at 94ba2ca (matched fetched origin). 16 source-only commits, 30 files reviewed before merge.
- Merge invoked with --no-commit --no-ff. All conflicts resolved and staged; merge commit intentionally NOT created. GitHub Desktop review is the next step.
- Source-only commits:
94ba2ca Use fully qualified PHPMailer class in deployment preflight
ad9cbba Fix contact deployment, SMTP configuration and failure reporting
6c74c0d Fix contact deployment, SMTP configuration and failure reporting
268fc65 Fix contact deployment, SMTP configuration and failure reporting
194cb78 Fix contact deployment, SMTP configuration and failure reporting
d01b855 Fix contact deployment, SMTP configuration and failure reporting
9bccf73 Restore original Modern Group image logo in all page headers
5facacc Restore three related group product cards at bottom of MDHI products page
5ec0aff Focus MDHI homepage products and site identity on the Taicang operating company
17e8b7f Add supplied robots sitemap and llms files unchanged
e24d626 Simplify legal footer, identify About company and correct company page titles
cf4636e Align homepage company identity and add self-referencing canonicals
270bd99 Use MDHI legal name at homepage first mentions
ec106fc Align MDHI legal and short company names
5051945 Align MDHI legal and short company names
453ce17 Align MDHI legal and short company names
- Every conflicted HTML used committed optimization HEAD as its structural base, retaining GA, consent, theme, navigation, alt, canonical, description and footer. Per-file resolutions:
  - abtmdhi.html: Kept current About structure and alt; adopted old full legal name in visible H1.
  - ad-ruling.html: Kept current optimized page; full address added only where absent.
  - covid.html: Kept current optimized page; full address added only where absent.
  - index.html: Retained current HTML structure; incorporated old Taicang-focused introduction, product cards, delivery and evidence sections. Added one visible service/location H1, readable mobile carousel text and separated outline/gold actions.
  - manufacturing-capabilities.html: Kept current optimized page; full address added only where absent.
  - mdhiawd.html: Kept current optimized page; full address added only where absent.
  - mdhicont.html: Kept current optimized page; full address added only where absent.
  - mdhimains.html: Kept current redirect destination and canonical.
  - mdhimgmt.html: Kept current redirect destination and canonical.
  - mdhioutput.html: Kept current redirect destination and canonical.
  - mdhipro.html: Imported old product main and matching styles; removed duplicate product FAQs, retained visible FAQ entry and current alt text/header/footer/GA. Kept related Group product cards.
  - mdhiproje.html: Kept current optimized page; full address added only where absent.
  - mdhiqc.html: Kept current optimized page; full address added only where absent.
  - mdhisvc.html: Kept current optimized page; full address added only where absent.
  - medi.html: Kept current optimized page; full address added only where absent.
  - meem-grand-opening.html: Kept current optimized page; full address added only where absent.
  - mggal.html: Kept current redirect destination and canonical.
  - mmec.html: Kept current redirect destination and canonical.
  - mmecnews.html: Kept current optimized page; full address added only where absent.
  - mmecnews2.html: Kept current optimized page; full address added only where absent.
  - topg.html: Kept current optimized page; full address added only where absent.
- Excluded unrelated old SMTP/deployment changes: js/contact-form.js, sendMail.php, deploy/deploy.sh kept current; newly introduced deploy/CONTACT-MAIL.md and .github/workflows/contact-checks.yml removed from this merge.
- Imported css/mdhi-focus.css for old homepage sections. Imported robots.txt unchanged. Rebuilt sitemap from existing indexable pages, omitted redirects/nonexistent old URLs, included FAQ. Removed nonexistent llms page links and added FAQ.
- Shortened supplier-prequalification heading and split sales/commercial paragraphs without new factual claims. Ensured full address in every shared-footer page or existing contact area. Maintained copyright range/year script.
- FAQ left gradient strengthened; current FAQs, imagery, quotation panel, alt work and data preserved. Existing image audit files describe the pre-merge image inventory; branch content additions/removals change that snapshot.
- Verification: homepage/products/FAQ/Contact checked at 1440 and 390px; no horizontal overflow; corrected MasterSlider numerical width and mobile mask clipping; one homepage H1 and requested title.
- Metadata (18 indexable pages): missing descriptions 0→0, duplicate descriptions 0→0, missing canonical 0→0. Generic anchors 0→0. Existing non-www canonical pattern retained; five redirects retain target canonicals.
- FAQ JSON-LD matches 12 visible questions/answers. GA config/order check passed; cookie JS, Contact form JS and sendMail.php byte-identical to pre-merge HEAD. No new console exceptions; existing Contact scrollSlider error remains. Primary gold button normal/hover contrasts remain 7.38:1 and 9.43:1; focus uses same colors with visible outline.
- Certificate PDFs pending confirmation: no PDFs exist in repository. No certificate download entry added. Project proof uses existing Projects/Quality/Awards links and real MDHI yard image.
- Exact next step: review the resolved pending merge and working-tree refinements in GitHub Desktop, including homepage/product design; user decides when to create the merge commit. Do not push or deploy. Missing images/com1.jpg remains a separate existing asset issue.

## Visual restoration and user-supplied FAQ image
- Pending merge remains at MERGE_HEAD 94ba2ca; conflict resolutions preserved and no merge commit created.
- All shared header social links now use new LinkedIn company URL, existing Facebook and X destinations, new-tab security attributes and accessible labels. Old LinkedIn URL count: zero in root public HTML. Facebook, X and LinkedIn could not be independently verified because automated requests were blocked.
- Homepage uses original-style yellow navigation and current HOME state, no empty dropdown lists, COMPANY links to About, CONTACT link and FAQ submenu preserved. The existing newer hero and image-led MDHI content are retained; this does not reproduce the published homepage's exact section order or Latest News section.
- Added three image-led grouped product links and image cards for projects, quality and awards, all using repository assets. Three product group cards link to the common structural-steel category explorer; direct category selection via URL is not implemented. Manufacturing image and single footer enquiry retained.
- Products order: hero → restored Four Product Lines → structural steel categories → restored original-style outbound Modern Group product cards → new FAQ panel → enquiry/footer. Both product-line sections repeat destinations in different contexts; this should be reviewed for redundancy. ACHE/HRSG are expanded in card titles.
- Media company-video embed remains YouTube ID 3XiJC_uAQCE with descriptive iframe title; an explicit external fallback link was added. Automated YouTube verification was blocked.
- FAQ uses the user-supplied workshop welding image in three responsive WebP variants; full-image mobile presentation, desktop cover crop and accurate alt text. FAQ JSON-LD remains matched.
- Local verification: desktop/mobile 1440/390 page checks show one H1 and no horizontal overflow on homepage, Products, FAQ, Contact; 12 FAQ answers match JSON-LD; no new JavaScript exceptions detected. Existing Contact scrollSlider exception remains. GA ID/order and cookie/contact JS remain unchanged.
- Outbound MMEC and MEEM product URLs correspond to existing destinations. The MEEM and MMEC sites were accessible through the web tool; individual page accessibility should be checked interactively before publication.
- Exact next step: inspect the uncommitted merge and these additional unstaged changes in GitHub Desktop, review homepage section order, repeated product-line cards and common category links, and confirm social/video destinations. Do not commit or publish without direction.

## Six-category correction
- Current merge remains pending at MERGE_HEAD 94ba2ca; no commit, push or deployment.
- Removed homepage award card, rebalanced project and quality entry cards into two columns, and replaced three broad product cards with six distinct image-led categories in the requested order. Removed Four Product Lines and outbound Group cards from Products, leaving six visible anchored sections and the FAQ panel.
- 01 Industrial Building & Equipment Steel Structures: images/01-industrial-building-01-web.webp.
- 02 Architectural & Infrastructure Steel: images/06-architectural-aess-03-web.webp.
- 03 Pipe Racks, Support & Access Structures: images/02-pipe-rack-01-web.webp.
- 04 Bulk Material Handling Structures: images/05-conveyor-03-web.webp.
- 05 Heavy Platework, Ductwork & Casings: images/04-platework-02-ducting-web.webp.
- 06 Non-Pressure Equipment & Integrated Assemblies: images/07-modular-02-web.webp.
- Category 06 image depicts a preassembled steel module; it supports the integrated assemblies portion, but is not independently verified as non-pressure equipment. Confirm a more specific representative asset if required. Descriptions intentionally avoid unverified pressure-equipment claims.
- Changed index.html, mdhipro.html, css/home-visual.css and this handoff. FAQ, analytics, cookie and Contact form logic were not modified.
- At 1440px and 390px both pages display six categories in correct order, use six distinct existing images and have no horizontal overflow. All six homepage links resolve to matching product section IDs; the FAQ panel remains. No Awards proof card or group diversion section remains.
- Existing scrollSlider JavaScript exception remains on Products; no new exception observed. QA: re-review full-page headings/link treatments and the non-pressure equipment mapping. No mind-map attachment was available in this turn; order and labels follow the user's explicit list.

## Latest user revisions
- Restored the Products main content to the version immediately before the six-category rewrite: original seven-category explorer, Four Product Lines, related Group product cards and designed FAQ panel. Restored its prior structured data and kept current header, social links, consent and footer.
- Kept six homepage showcase cards, and mapped them to the closest restored category. Product page now selects and reveals the requested category when opened from those links or when the URL hash changes, including the mobile accordion. Pipe racks/access combines more than one original category; non-pressure/integrated assemblies links to the original modular/preassembled category.
- Replaced Explore MDHI Capabilities cards with Manufacturing & Facility, Quality & Inspection, Project Experience and Project Delivery, each with a real image, short explanation and descriptive link.
- About page visible H1 now reads Modern Heavy Industries; full legal name remains in body copy.
- Verification at 1440px and 390px: four capability cards, no horizontal scrolling, all six links select their respective original category and reveal an anchor. Existing scrollSlider exception persists; no new error observed.
- Exact next step: review uncommitted changes and pending merge in GitHub Desktop. Confirm the approximate six-to-seven category mapping, especially the combined pipe racks/access and non-pressure/integrated categories. Do not commit or deploy without instruction.

## Latest product presentation corrections
- Removed Four Product Lines section from Products, retaining the later Group product links.
- Split homepage pipe-rack and equipment/access scope into separate cards; homepage now shows seven cards, numbered 01–07 in larger 26px type. The new card links to restored product category 03.
- Removed gold background behind Group product-card link labels. Combined the Products FAQ and Contact entries into one bottom section, removing the second enquiry block.
- Verification at 1440px and 390px: seven cards, sequential numbers, transparent Group link labels, one FAQ/Contact area, correct category-03 selection, no horizontal overflow. Existing scrollSlider exception remains.
- Exact next step: review pending merge and uncommitted visual changes in GitHub Desktop. No commit, push or deployment.

## Latest visual refinements
- Rebalanced the seven-card homepage layout by turning the last card into a wide feature with an adjacent project-scope summary; it stacks on mobile.
- Products FAQ and Contact links now appear as equal outlined actions with larger labels and targets.
- Unified the footer copyright, address and privacy bands to one charcoal background and removed the intervening shadow.
- Verified at 1440px and 390px: seven cards, both action links, matching footer backgrounds and no horizontal overflow. Existing scrollSlider error persists. Pending merge remains uncommitted.

## Latest small visual checks
- Products FAQ/Contact actions have stronger borders, larger text and 54px minimum height, with visible hover and focus states.
- Homepage feature label renamed Supply Scope and aligned to its heading and text.
- Desktop/mobile local preview: seven product cards, aligned label, both action destinations, and no horizontal scrolling. Scripted check found no missing local link targets on homepage or Products.
- Existing scrollSlider JavaScript exception and missing images/com1.jpg remain known issues; they were not changed in this visual pass.
- Pending merge remains uncommitted. Next: review these refinements in GitHub Desktop; investigate the known script/asset issues separately.

## Homepage sequence update
- Removed the entire former “From Workshop to Delivery” section and removed numbered section/product labels from homepage content.
- Added a three-image “Explore Our Projects” entry immediately after the product showcase, using existing MDHI project imagery and linking to the Projects page.
- Reordered capability cards to Detailing & Engineering, Fabrication & Facility, Quality & Inspection, Logistics & Delivery.
- Verified desktop 1440px/mobile 390px: requested order, three project cards, seven unnumbered product cards, existing image files and no horizontal overflow; no new page errors in the homepage preview.
- Files changed: index.html, css/home-visual.css and this handoff. Pending merge remains uncommitted. Next: review homepage design in GitHub Desktop.

## Homepage product alignment and layout
- Replaced the image-heavy project block with one concise “View MDHI Projects” link.
- Rebuilt seven homepage product cards to match Products category tabs 01–07 exactly in title, order, representative gallery image and linked selected category.
- Redesigned the homepage introduction as a responsive text/MDHI-yard-image layout, retaining existing company facts and correcting image dimensions to 4:3.
- Verified each homepage title and category link against its Products tab; each chosen image exists within the matching Products gallery. Desktop 1440px/mobile 390px: no horizontal scrolling; correct intro image proportions.
- Product page still reports the existing scrollSlider exception; no GA, cookie, Contact or merge-state changes. Pending merge remains uncommitted.
- Next: review homepage wording, product images and introduction in GitHub Desktop.

## EPC homepage redesign
- Existing homepage carousel markup retained byte-for-byte. Only first-slide Read More CSS changed to remove white outer border/highlight and provide a gold keyboard focus outline.
- Below the carousel: company introduction and three confirmed facts, seven product cards with scope keywords and Supply Scope, three industry/application project entries, six-stage execution journey, quality/documentation and enquiry. Removed previous group tonnage metric.
- Project links point to existing industry controls on mdhiproje.html; added three stable IDs. Images illustrate applications only, with no invented project identity.
- Six execution images: engin1.webp, wtg7.webp, mdhindt1.webp, suyee/BAY14.webp, wtg14.webp, wtg38.webp. Each has a specific alt and an existing destination.
- Products eyebrow changed to Structural Steel & Platework. Shared enquiry components in 16 pages retain their destinations, with unified wording, hover styles and no white gap at footer. Shared eyebrow style updated.
- Responsive checks at 1440, 1024 and 390px: one homepage H1, seven cards, six stages, three project entries, no horizontal overflow, all new stage image files available. Read More computed border 0px and enquiry bottom margin 0px. Three project anchors exist. Browser reported scrollSlider and getContext exceptions in the preview; no script edits made in this pass. Merge remains pending.

### Projects by end-use industry
- mdhiproje.html and css/catalogue.css. Six industries, 29 entries. Power & Utilities 12, Renewable & Low-Carbon 1, Oil, Gas, LNG & Chemicals 5, Industrial Manufacturing 1, Mining, Metals & Minerals 4, Buildings & Infrastructure 6.
- HRSG counts describe plant equipment, separate from MDHI supply. Old industry fragment opens Beni Suef. Waste-to-energy remains a utility without assuming renewable fuel. Biomass is under renewables. Cement production is under manufacturing. No empty industries.
- Updated 12 plants per supplied notes. Keep Mông Dương II separate. Use plant capacity until confirmed photos arrive for Mông Dương 1, Kushiro, Dinginin, Beni Suef and New Capital. Do not assign the old grouped biomass, Dinginin and Egypt photos to individual plants without verification. Ofunato, Buzen, Mariveles and Burullus were only in the former group labels and are held for individual scope and photo confirmation. Files preserved.
- Desktop 1440 and mobile 390 checked all entries, selected detail, image decoding, next controls, page width and legacy fragment. Next step is to match confirmed plant photos and review the four former group names.

### Photo and classification review
- index.html uses heavy structural steel, mechanical platework and secondary steel. mdhiproje.html uses images/projects/kushiro.webp and kushiro-sm.webp from 7-5 Layer 15 as identified by the owner, and existing dinginin WebPs from the 1,336 MW project folder, Layer 24.
- Industry follows end use. Waste-to-energy stays in utilities, biomass in renewables, polymers in chemicals, cement in manufacturing, iron/copper mines in mining and public venues in infrastructure. HRSG is equipment.
- Confirm 8-6 layers 2/4/5 individually for Beni Suef, New Capital and Burullus. Mông Dương 1 needs its own image (7-5 layers 25/27/28 belong to II). Original cover-based matches still require review for Mary River, Omsk, HOFOR, Moxie and NFL stadium.

Egypt update — mdhiproje.html and images/projects/{beni-suef,new-capital,new-capital-sm}.webp. Owner supplied the two images in that order. New Capital 2.4 GW / 4 HRSG describes the project package per https://www.mdhiglobal.com/prohrsg.html, not whole plant capacity. Removed Mông Dương 1, retained II. 28 projects, 11 under Power & Utilities. No standalone Burullus image assigned.
