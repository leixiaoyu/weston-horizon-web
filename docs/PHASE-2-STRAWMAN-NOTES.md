# Phase 2 Strawman Notes — Content Red-Line Review

**Purpose:** Every item below flags something written in `messages/en.json` that is based on an assumption or an incomplete fact. Check each box when confirmed, or add a correction inline. Once cleared, the content is ready for translation.

**File to edit after review:** `messages/en.json`

---

## 1. Corporate / Group Structure

### 1.1 Heyi Industrial — founding year
- **Written:** "over 30 years of experience" (approximate, no specific year)
- **Assumption:** Discovery interview said "30+ years" but gave no founding year.
- [x] **Confirm:** What year was Heyi Industrial founded? (e.g., "Founded 1993" or "Founded 1990") — this lets us use a concrete year instead of the approximate phrase. **Founded 1989 as Dongguan Guanyang Industrial Limited. Renamed to Heyi Industrial at [rename year TBD]. Updated copy to "over 35 years" / "since 1989" throughout.**

### 1.2 Heyi Industrial — location
- **Written:** "[TBD — confirm city/province, China]" (placeholder in About → groupStructure → heyi → established, location, body)
- **Assumption:** Manufacturing is in China, but specific city/province is unknown.
- [x] **Confirm:** Where is Heyi Industrial's main factory or registered address? (city, province) **Dongguan, Guangdong Province, China. Updated established, location, and body fields.**

### 1.3 Yukon Horizon — Hong Kong registration details
- **Written:** "Incorporated in Hong Kong" with no year given.
- **Assumption:** No founding year was provided in the discovery session.
- [ ] **Confirm:** What year was Yukon Horizon incorporated? Is there a registration/license number you want listed publicly?

### 1.4 Weston Horizon LLC — US state of incorporation and address
- **Written:** "Incorporated in the United States in 2022" — state is left vague.
- **Assumption:** "Incorporated 2022" was stated in discovery; state unknown.
- [ ] **Confirm:** In which US state is Weston Horizon LLC incorporated? What is the business mailing/registered address?

---

## 2. Contact Information

### 2.1 Weston Horizon LLC — US phone number
- **Written:** "[TBD — US phone number]"
- [ ] **Confirm:** Is there a US phone number for customer-facing use? If not, should the contact page show email-only for the US entity?

### 2.2 Weston Horizon LLC — US mailing address
- **Written:** "[TBD — US mailing address]"
- [ ] **Confirm:** What address should appear on the website for Weston Horizon LLC? (Can be a registered agent address or office address.)

### 2.3 Yukon Horizon — Hong Kong address, phone, email
- **Written:** All three as "[TBD]"
- [ ] **Confirm:** Should the Yukon Horizon (HK) office be listed on the contact page at all? If yes, provide address, phone, and a contact email.

### 2.4 Heyi Industrial — China address, phone, email
- **Written:** All three as "[TBD]"
- [ ] **Confirm:** Should Heyi Industrial's address/phone be listed publicly on the US marketing site? If yes, provide details.

### 2.5 Primary contact email
- **Written:** `raymondl@westonhorizon.com` for Weston Horizon LLC contact.
- **Assumption:** This is drawn from the discovery session user email. Is this the right email to show publicly on the website, or should it be a generic alias like `info@westonhorizon.com` or `sales@westonhorizon.com`?
- [x] **Confirm:** Public-facing contact email address. **`info@westonhorizon.com`. Replaced all instances of `raymondl@westonhorizon.com` in en.json (Contact → offices → weston → email, Footer → contact → email).**

---

## 3. Antimony-Based Flame Retardants — Product Grades

### 3.1 Product list
- **Written:**
  - Antimony trioxide (ATO, Sb₂O₃)
  - Sodium antimonate (NaAbO₃)
  - Antimony pentoxide (Sb₂O₅) dispersion
  - "[TBD — confirm full product grades offered]"
- **Assumption:** ATO is almost certain. Sodium antimonate and antimony pentoxide are common Heyi-type offerings but were not explicitly confirmed.
- [ ] **Confirm:** Which antimony-based products does Heyi currently offer for North American supply? (Product names + grades/specifications, or a product list PDF if available.)

### 3.2 ATO particle size / surface treatment grades
- **Written:** Generic "antimony trioxide (ATO)" with no particle size or grade detail.
- [ ] **Confirm:** Are there multiple ATO grades (e.g., high-purity, micronized, surface-coated)? If so, should grade-level detail appear on the website or only in TDS documents?

---

## 4. Halogen-Free Flame Retardants — Product Grades

### 4.1 MCA and MPP — confirmed products
- **Written:** Melamine cyanurate (MCA) and melamine polyphosphate (MPP) as specific named products.
- **Assumption:** Both were named in the discovery interview. Written as confirmed.
- [ ] **Confirm:** Are MCA and MPP currently in active supply for North American customers, or still in development/qualification? Any specific grade designations (e.g., MPP-70, MCA-110)?

### 4.2 Additional halogen-free products
- **Written:** "[TBD — confirm any additional halogen-free products: ammonium polyphosphate, aluminium diethylphosphinate, etc.]"
- [ ] **Confirm:** Does the halogen-free FR line include ammonium polyphosphate (APP), aluminium diethylphosphinate (AlPi/Exolit-type), or other phosphorus/nitrogen compounds?

---

## 5. Engineering Plastics — Product Line

### 5.1 Resin families
- **Written:** "[TBD — confirm specific resin families: PPS, PEEK, LCP, PPA, PEI, or other?]"
- **Assumption:** "High-performance engineering plastics for extreme conditions" was stated but no specific polymer families were named.
- [x] **Confirm:** Which resin families are in scope? (e.g., PPS, PEEK, LCP, PPA, PEI, Nylon 46, other?) This is the most critical product gap to fill — the category body copy is intentionally vague until confirmed. **Confirmed: PPS, PEEK, LCP, PPA. Updated Products → categories → engineeringPlastics body and typicalProducts array; also updated Home → categories → engineeringPlastics body to namedrop the four families.**

### 5.2 FR-compounded vs. base resin
- **Written:** "[TBD — confirm whether these are compounded grades with FR, reinforced grades, or both]"
- [x] **Confirm:** Are these engineering plastics sold as flame-retardant compounded grades (FR-grade PPS, etc.), reinforced grades (glass-filled), base resins, or all of the above? **Largely sourced to customer specification given the R&D partnership model — grades are not pre-compounded off a standard catalog. Copy updated to reflect "sourced to your specification" throughout.**

---

## 6. Certifications and Compliance Claims

### 6.1 UL94 ratings
- **Written:** "UL94 V-0 and V-2 targets routinely achieved" in the E&E industry section; "UL94 and FMVSS 302 specification requirements" for automotive.
- **Assumption:** These are standard FR specification targets; assumed Heyi products have been validated to these standards but this was not explicitly confirmed.
- [ ] **Confirm:** Does Heyi hold UL recognition/listing for any products? If yes, which products and which UL94 ratings? If not, the copy should say "can support customers targeting UL94 V-0 ratings" rather than implying certification.

### 6.2 REACH / RoHS / sustainability data
- **Written:** "sustainability certifications" mentioned in audience card for OEMs.
- [ ] **Confirm:** Does Heyi supply REACH SVHC declarations, RoHS compliance statements, or other sustainability documentation? Any ISO 14001 or IATF 16949 certification?

### 6.3 ISO 9001
- **Written:** Not mentioned.
- [ ] **Confirm:** Does Heyi Industrial hold ISO 9001 certification? If yes, this should be highlighted in About and Products.

---

## 7. Brand Voice and Positioning

### 7.1 Tagline hierarchy
- **Written:** Primary positioning thesis: "Antimony chemistry, from source, with technical depth." Secondary legacy tagline "Building Trust, Delivering Quality" is not used in the EN copy.
- **Assumption:** The discovery interview confirmed the new thesis supersedes the old tagline, but the old tagline may still appear in Chinese materials or existing collateral.
- [ ] **Confirm:** Should "Building Trust, Delivering Quality" appear anywhere on the site (e.g., footer, About page) as a legacy secondary tagline, or is it fully retired?

### 7.2 "30+ years" phrasing
- **Written:** Used in hero subtitle, About section, group structure description.
- [x] **Confirm:** Is "30+ years" accurate as of 2025–2026? (Depends on Heyi founding year — see item 1.1.) Once founding year is confirmed, decide whether to state the year directly ("since 1993") or keep the approximate phrase. **Resolved via 1.1: founded 1989. Updated all instances to "over 35 years" or "since 1989" as appropriate to context.**

---

## 8. Inventory / Lead Time Claims

### 8.1 "We hold inventory" claim
- **Written:** "We hold inventory and maintain safety stock to support our North American customers' production schedules." (About → values → reliableSupply)
- **Assumption:** Assumed based on the positioning as a direct-source NA subsidiary. If Weston Horizon operates on a made-to-order basis without US-based stock, this must be removed or revised.
- [x] **Confirm:** Does Weston Horizon LLC hold physical inventory in North America, or are orders sourced-to-order from Heyi with lead times? If lead times apply, what are typical lead times? **FALSE CLAIM — removed. Business model is R&D partnership / made-to-customer-specification. Sample quantities stocked in NA for evaluation; production sourced to spec with 6–8 week lead times. The `reliableSupply` value key replaced with `coDevelopment`: "Built around your formulation". Lead times and NA sample stock woven into Home (supplyChain value prop), audiences (compounders body), Products intro, and Contact sample request body.**

---

## 9. Sample Request Form — Policy

### 9.1 Sample availability
- **Written:** "We offer samples for qualified development and qualification projects."
- [ ] **Confirm:** Is sample supply open to all inquiries, or is there a qualification step (e.g., minimum project volume, NDA, qualification questionnaire)? Adjust the form intro accordingly.

### 9.2 Target response time
- **Written:** General inquiry: "within one business day." Sample request: "within two business days."
- [x] **Confirm:** Are these response time commitments realistic given current team size and time zone coverage? **Confirmed acceptable as written. Note: sample request body now also clarifies that production lead times are 6–8 weeks (distinct from the response time to the inquiry itself).**

---

## 10. Scope / Pages

### 10.1 No blog / resources / careers
- **Written:** The four pages (Home, About, Products, Contact) carry all content. No blog, resource library, or careers section.
- [ ] **Confirm:** Still correct? Any need for a Downloads page (TDS/MSDS PDFs) — even a simple one linking to documents — before launch?

### 10.2 Footer legal line
- **Written:** "Weston Horizon LLC is a fully-owned subsidiary of Heyi Industrial."
- [ ] **Confirm:** Is this the correct legal relationship to state publicly? Should Yukon Horizon be mentioned? Should there be a formal copyright notice format (e.g., "© 2025 Weston Horizon LLC")?

---

## Priority Queue (Top 10 — Answer These First)

| # | Question | Why it blocks copy |
|---|---|---|
| 1 | Heyi founding year (1.1) | "30+ years" claim precision; repeated on every page |
| 2 | Engineering plastics resin families (5.1) | Entire product category body is placeholder |
| 3 | Antimony-based product grades (3.1) | Product page typicalProducts array is incomplete |
| 4 | Halogen-free additional products (4.2) | Product page typicalProducts array is incomplete |
| 5 | UL94 certification status (6.1) | Compliance claim may overstate if no UL listing |
| 6 | US address and phone (2.1, 2.2) | Contact page has two "[TBD]" fields |
| 7 | Public-facing contact email (2.5) | Contact form destination |
| 8 | Inventory / safety stock policy (8.1) | "We hold inventory" claim — delete if untrue |
| 9 | ISO 9001 certification (6.3) | Trust signal — should be added if held |
| 10 | "Building Trust, Delivering Quality" retirement (7.1) | Whether old tagline appears anywhere |

---

## 11. Resolved 2026-05

The following corrections were confirmed by the user and applied to `messages/en.json` on 2026-05-18.

| Item | Confirmed answer | en.json change |
|---|---|---|
| 1.1 Founding year | Founded 1989 as Dongguan Guanyang Industrial Limited; renamed to Heyi Industrial at [rename year TBD] | `About.groupStructure.heyi.established`, `.body`; all "30+ years" → "over 35 years" / "since 1989" |
| 1.2 Location | Dongguan, Guangdong Province, China | `About.groupStructure.heyi.location` and `.body` |
| 2.5 Public email | `info@westonhorizon.com` | `Contact.offices.weston.email`, `Footer.contact.email` — both replaced |
| 5.1 Engineering plastics resin families | PPS, PEEK, LCP, PPA | `Products.categories.engineeringPlastics.body` and `.typicalProducts` rewritten; `Home.categories.engineeringPlastics.body` updated to namedrop all four |
| 5.2 FR-compounded vs. base resin | Largely sourced to customer specification; not a standard compounded catalog | `Products.categories.engineeringPlastics.body` notes "sourced to customer specification" |
| 7.2 "30+ years" phrasing | Founded 1989 → "over 35 years" or "since 1989" | Updated in hero subtitle, valueProps.sourceAccess, About.groupStructure.heyi.body |
| 8.1 Inventory claim | **FALSE** — no NA safety stock. Sample quantities in NA for eval; production 6–8 week lead time | `About.values.reliableSupply` deleted; replaced with `coDevelopment` ("Built around your formulation"). Lead time / NA sample stock woven into Home (supplyChain value prop), audiences.compounders.body, Products.intro, Contact.sampleRequest.body |
| 9.2 Lead time / response time | 6–8 weeks production lead time confirmed; 1 BD / 2 BD inquiry response times acceptable | `Contact.sampleRequest.body` now distinguishes inquiry response time from production lead time |
