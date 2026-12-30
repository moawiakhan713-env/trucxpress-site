# TrucXpress website: SEO task list

Site: https://trucxpress.com
Prepared: 26 December 2026
Owner: MMK (Moawia Khan)

## Instructions for Claude Code

1. Read this whole file, then look at how the site is built and deployed before changing anything.
2. Talk to MMK in **Roman Urdu or English only**. Never use Devanagari script. Website text stays in English.
3. Do Part A yourself, in order. Show MMK the changes before they go live.
4. Then take MMK through Part B **one step at a time**: say what to open, what to click, what to type and why it matters. Wait until he says it is done before giving the next step.
5. Ask the Part C questions before you touch any text they affect. Do not guess the answers.
6. Tick each box in this file when the item is finished, and add the date.

**Rules for website text**

- Never invent reviews, client names, load counts, earnings, rates or statistics.
- Do not name a real carrier without that carrier's permission.
- Do not promise loads or income.
- Do not use long dashes as punctuation between clauses.
- TrucXpress is a **dispatch service**, not a freight broker. Do not target "truck brokerage" keywords.
- Keep existing URLs. If one must change, add a 301 redirect.

## Where the site stands

Source: Google Search Console export, web search, 29 November to 24 December 2026.

| | 29 Nov to 11 Dec | 12 to 24 Dec | Total |
|---|---|---|---|
| Impressions | 388 | 660 | 1,048 |
| Clicks | 4 | 12 | 16 |
| Average position | 46.4 | 34.6 | 39.0 |

- United States: 894 impressions, 3 clicks, position 40.2
- Pakistan: 34 impressions, 9 clicks

| Page | Impressions | Clicks | Position |
|---|---|---|---|
| `/` | 79 | 12 | 8.8 |
| `/truck-dispatch-arizona` | 264 | 1 | 45.1 |
| `/services/box-truck` | 218 | 0 | 43.6 |
| `/services/dry-van` | 152 | 0 | 46.6 |
| `/truck-dispatch-pricing` | 54 | 1 | 17.5 |
| `/services/reefer` | 26 | 1 | 40.5 |
| `/dispatch-for-new-authority` | 25 | 0 | 22.6 |
| `/services/flatbed` | 20 | 1 | 22.9 |

| Keyword group | Impressions | Position |
|---|---|---|
| Box truck and straight truck dispatch | 197 | 44.4 |
| Dry van dispatch | 145 | 45.2 |
| Flatbed dispatch | 15 | 20.5 |
| Reefer dispatch | 14 | 23.8 |

What this means:

- Visibility is growing, but most rankings are around page 4.
- Box truck is the first priority. It has the largest relevant keyword group, and box trucks are the current business focus.
- Flatbed and reefer look closer to page 1, but the numbers are too small to act on yet.
- Several of the Arizona queries that show up are for "truck brokerage", which is not our service.

---

## Part A: work for Claude Code

### A1. Redirect old and duplicate URLs (do first)

Old `www` pages still appear in Google.

- [x] Check what each URL below returns now, then add a **301** straight to the new page, with no redirect chain: _(done 26 Dec 2026, live 31 Dec 2026 PKT)_

| Old URL | New URL |
|---|---|
| `https://www.trucxpress.com/our-services.html` | `https://trucxpress.com/services` |
| `https://www.trucxpress.com/about-us.html` | `https://trucxpress.com/about-us` |
| `https://www.trucxpress.com/contact.html` | `https://trucxpress.com/contact` |
| `/our-services` and `/our-services/` | `/services` |

- [x] Redirect every other `www` and `http` URL to the same path on `https://trucxpress.com`. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Check that `.html` and trailing-slash versions do not open as separate copies of a page. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Check that every page has one correct canonical tag. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Test the contact and apply forms afterwards. `robots.txt` mentions `/send.php`, so a redirect rule must not break form posts. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_

### A2. Improve the box truck page

Page: `/services/box-truck`. It currently has about 650 words, 4 FAQs, and no section on 26 ft trucks, fees or new authority.

- [x] Keep the URL and the main heading, "Box Truck Dispatch Service". _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Use these phrases naturally, without repeating them for the sake of it: box truck dispatch, box truck dispatcher, box truck dispatch services, straight truck dispatch, 26 ft box truck. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Add these sections: _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
  - **26 ft box truck dispatch:** what we need to know (box length, payload, lift gate, dock height, home base, how far the driver will run)
  - **What a box truck dispatcher does:** load search, rate negotiation, broker setup, rate confirmation check, paperwork
  - **What it costs:** short answer, then a link to `/truck-dispatch-pricing` (see C1)
  - **New authority with a box truck:** some brokers set a minimum authority age, so be honest that choice is smaller at first; link to `/dispatch-for-new-authority`
  - **How to start:** the documents needed, then a link to `/apply`
- [x] Add FAQs with short, direct answers: _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
  - How much does box truck dispatch cost?
  - Do you dispatch 26 ft box trucks?
  - Can you dispatch a box truck with a new MC number?
  - Do I have to accept every load?
  - What documents do you need to start?
- [x] Verify any regulation (CDL, weight, USDOT, authority) on an official FMCSA page before publishing it. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Keep the useful content already on the page. Aim for complete, not long. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_

### A3. Add internal links to the box truck page

- [x] Home page: a visible text link such as "Box truck dispatch", not only a menu item _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] `/services` _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] `/dispatch-for-new-authority` _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] `/truck-dispatch-pricing` _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] `/blog-box-truck-loads-without-cdl` _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] `/blog-loads-with-new-mc-number` _(done 26 Dec 2026, live 31 Dec 2026 PKT)_

### A4. Correct the "Phoenix office" wording

The Phoenix address belongs to the registered agent. The team does not work there, so the site should not suggest that it does.

- [x] Search the whole site, including meta descriptions, footer and structured data, for: `Phoenix office`, `based in Phoenix`, `Phoenix-based`, `office in Arizona`, `Offices in Phoenix`, `from the inside`. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Replace with true wording, for example: "TrucXpress LLC is an Arizona-registered company. Our dispatch team works remotely with carriers across the United States." _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] If the address stays on the site, label it "Registered address" or "Mailing address", whichever MMK confirms (see C2). _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] If structured data uses `LocalBusiness` with this address, change it to `Organization`. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_

### A5. Small technical checks

- [x] `sitemap.xml`: every page has the same date, 2026-11-15. Use each page's real last-changed date. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Blog posts show no dates. Add the real published or updated date. Do not make dates up. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_ Three posts carried over from the old site show 6 July 2026; MMK to confirm that date.
- [x] Check the box truck page and home page on a phone: speed, readable text, and working WhatsApp and Apply buttons. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Check for broken internal links. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_

### A6. Leave these alone for now

- [x] Do not rewrite the dry van, flatbed, reefer, hotshot, step deck or power only pages yet. Only the corrections in A4 and Part C apply to them. Changing everything together makes it impossible to see what worked. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_
- [x] Do not create dozens of city or state pages with near-identical text. _(done 26 Dec 2026, live 31 Dec 2026 PKT)_

---

## Part B: work for MMK

Claude Code: explain each of these to MMK in detail, one at a time, in Roman Urdu.

### B1. Search Console, after Part A is live

> **26 Dec 2026 correction:** the Part A zip was NOT uploaded yet. The sitemap resubmit and the three indexing requests below were done against the OLD live site. After the upload (planned together with the new Zoom call number), redo: resubmit the sitemap, and request indexing for `/services/box-truck`, `/` and `/truck-dispatch-arizona`. Validate Fix does not need repeating.
>
> **30 Dec 2026:** still NOT uploaded (an earlier "Upload done" and "Both done" were sent by mistake). The final zip with the new US calling line is ready; upload first, then redo the sitemap resubmit and the three indexing requests.
>
> **31 Dec 2026 (PKT):** uploaded. MMK confirmed the live home page shows "Call (480) 520-2355" and the 6%/7% rate line. Part D baseline comparison starts from this date. Sitemap resubmitted after the upload (31 Dec 2026). Indexing requested again for `/services/box-truck`, `/` and `/truck-dispatch-arizona` (31 Dec 2026).

- [x] Submit `https://trucxpress.com/sitemap.xml` under **Sitemaps**, if it is not there already. _(26 Dec 2026: resubmitted, read the same day, Success, 36 pages)_
- [x] Use **URL Inspection**, then **Request indexing**, for: _(26 Dec 2026: requested for all three)_
  - `https://trucxpress.com/services/box-truck`
  - `https://trucxpress.com/`
  - `https://trucxpress.com/truck-dispatch-arizona`
- [x] Open **Pages** under Indexing and give Claude Code a screenshot of the "Why pages aren't indexed" list. _(26 Dec 2026, data to 21 Dec, before Part A went live: 39 indexed, 18 not indexed. Page with redirect 7 (old www/http/index.html/our-services: correct). Not found 5: /faq/, /about-us/, www/about-us/ now 301; two old JS files (hero-cinematic.js, scene.js) are removed assets and harmless. Duplicate 3 and Crawled 2 are old www/.html blog URLs, now single-hop 301s. Discovered 1: /blog-factoring-questions, a real page not crawled yet: request indexing.)_

- [x] Extra, 26 Dec 2026: **Validate Fix** started for "Not found (404)" and "Duplicate without user-selected canonical"; indexing requested for `/blog-factoring-questions`.

### B2. LinkedIn and Facebook

The site already links to both profiles.

- [x] Check that each one has the logo, the same company name, a short description, the info@trucxpress.com email and a link to the website. _(26 Dec 2026)_
  - [x] LinkedIn _(26 Dec 2026: industry Medical Practices -> Truck Transportation, overview written, tagline, banner with "No long-term contract", founded 2025, street address removed, expired 928 number removed; new Zoom call number to be added when active; old medical billing posts cleaned up)_
  - [x] Facebook _(26 Dec 2026: cover photo, bio, description, WhatsApp 313 linked, website and LinkedIn links, closed 505 number removed, location left empty, WhatsApp action button, first post pinned)_
- [x] Use the same wording as the website. Do not write "Phoenix office". _(26 Dec 2026)_

### B3. Directory listings

- [ ] List TrucXpress in a few genuine trucking directories that have a dispatch service category. One to check: truckingdirectoryusa.com, which has an Arizona dispatch page and a "Get Listed" option.
  - 26 Dec 2026: truckingdirectoryusa.com "Get Listed" goes straight to a US$149.99 "White Glove - Done for You" payment to Barrgo LLC, with no free or basic option and no renewal terms shown. Skipped. Listing text is ready (see chat) for a free directory later.
  - 26 Dec 2026: B3 paused by MMK. Revisit when a genuine free trucking directory with a dispatch category is found.
- [ ] Do not buy links or bulk "500 backlinks" packages.
- [ ] Before paying for any listing, ask what it costs and whether it renews.

### B4. A real review

- [ ] After a few successful loads, ask the first carrier for an honest review and for written permission to show it.
- [ ] Until then, the site shows no testimonials.

### B5. Do not create a Google Business Profile

- [x] Nothing to do. Google requires in-person contact with customers and does not accept a virtual office that is not staffed. Rules: https://support.google.com/business/answer/3038177

### B6. Keep calling carriers

SEO will take time. For now, new carriers will come mainly from calls.

---

## Part C: questions for MMK

Claude Code: ask these first. The site text must match how the business really works.

- [x] **C1. Fee:** What fee should the site show? The plan discussed was 6% for the first 60 days, then 7%. Compare it with what `/truck-dispatch-pricing` and the home page cost calculator say now.
  - **Answer (26 Dec 2026):** Standard rate starts at 6% for the first 60 days, then 7%; final rate depends on equipment and fleet size.
- [x] **C2. Address:** Should the Phoenix address stay on the site, and under which label?
  - **Answer (26 Dec 2026):** Keep it, labelled "Registered address". Team works remotely; Mansehra office card removed, Pakistan phone line kept.
- [x] **C3. "No contract":** The home page says "No contract, no setup fee", but carriers sign a dispatch agreement. Would "No long-term contract" be correct? Check it against the notice period in the agreement.
  - **Answer (26 Dec 2026):** Use "No long-term contract".
- [x] **C4. "24/7 support":** The site says 24/7, and also lists Monday to Friday, 9 am to 7 pm Arizona time. Which is true?
  - **Answer (26 Dec 2026):** Drop the literal "24/7" claim; keep Mon to Fri, 9 am to 7 pm Arizona time as hours.
- [x] **C5. Phone:** The site shows a WhatsApp number. When the new US number is active, should it replace that number or be added beside it?
  - **Answer (26 Dec 2026):** WhatsApp number stays. The new US number will be added beside it for direct calls.
  - **Done (30 Dec 2026):** US calling line (480) 520-2355 (Tonet) added beside WhatsApp: menu bar, home hero, contact page, apply page, popups, footer, phone action bar (Call / WhatsApp / Apply) and the schema telephone. Also replaced the last "24/7" hero chip with "6% Starting rate". Not live until the zip is uploaded.

---

## Part D: checking results

Compare 4 to 6 weeks after Part A goes live. Use the same number of days in both periods.

- [ ] In Search Console open **Performance**, filter **Country: United States**, and export.
- [ ] Compare with this starting point:

| Measure | Now |
|---|---|
| US impressions | 894 in 26 days |
| US clicks | 3 in 26 days |
| Box truck page position | 43.6 |
| Box truck page impressions | 218 |

- [ ] If the box truck page has improved, give the dry van page the same treatment next.
- [ ] If it has not moved, check that Google has indexed the new version before changing the text again.

Rankings cannot be guaranteed. The count that matters most is how many US carriers apply or send a message through the site.
