# Content to supply or confirm

The website shows only what is confirmed in the lab's sources (Dr. Yadav's IIT (BHU) faculty page, read on 23 December 2026, and the lab infographic). Everything below is either missing or needs a decision before the site goes public. Where a file needs changing, the file is named.

## 1. Before launch

- [ ] **Final site address.** Decide on a domain or an IIT (BHU) sub-folder. Then set `SITE_URL` and `BASE_PATH` in `site.config.mjs`. Until then, canonical links and the sitemap point to `http://localhost:4321`. On GitHub Pages the address is set automatically.
- [ ] **Supervisor approval of wording.** Please check the following:
  - the hero tagline, "Building security that outlasts quantum computers." (`src/data/site.ts`)
  - the four theme texts (`src/data/themes.yaml`)
  - the handshake figure: lanes, the seven messages, the three modes and their one-line explanations (`src/data/handshake.ts`)
  - short texts written for the site that are not in the sources:
    - the Research page introduction (`src/data/research.ts`, `researchIntro`)
    - the home "Research themes" intro sentence (`src/pages/index.astro`)
    - the handshake figure's introduction (`figure.intro` in `src/data/handshake.ts`)
    - the one-line summary of the IEEE TIFS paper in the home carousel (`src/pages/index.astro`)
    - the "How we work" sentence on the Research page (`src/pages/research/index.astro`)
- [ ] **Theme tags on papers.** Each paper was assigned one or more of the four themes from its title (`themes:` in `src/data/publications.yaml`). The tags decide which papers appear on each theme page and in the Theme filter. Please check them. Only three papers are tagged "AI for Security, Security of AI" (C1, C6, C14).

## 2. Photos (with consent)

Photos in use (`src/assets/people/`): Dr. Yadav, Devanshi Goswami, Gaurav Pandey, Narayan Dwarkanath Datye, Onkar Garg, Abhinav Dogra, Mitanshi, Eshika Choudhary, Ganesh Pandit.

- [ ] Missing member photos: Atifa Jaan, Rahul Sood. Until they arrive, these two have an initials tile. Name each file after the person's id (for example `atifa-jaan.jpg`) and add `photo:` to their entry in `src/data/people.yaml`.
- [ ] A larger photo of Eshika Choudhary. The current one is only 90 × 128 pixels and looks soft; at least 600 × 600 is better.
- [ ] Group or lab photo for the home page hero. Put it in `src/assets/photos/` and set `heroPhoto` in `src/data/site.ts`. The dark overlay is already in place.
- [ ] Confirm that everyone shown has agreed to their photo being published.

## 3. People

- [ ] **Confirm who is listed on the Team page.** Several students are registered at other institutes (IIT Ropar, IIT Mandi, IIT Roorkee). Add anyone who is missing.
- [ ] **Spelling of Eshika Choudhary.** Her papers use "Choudhary"; the faculty page student list uses "Chaudhary". The site uses "Choudhary" everywhere.
- [ ] Confirm the role labels: "MS (Research)" for Onkar Garg, Abhinav Dogra and Mitanshi, and "MTech, completed" for the alumni.
- [ ] **Yash Pasrich (C3).** Crossref lists this co-author as "Pasricha". Please confirm the spelling.

## 4. Publications

- [ ] **Year of the IEEE CSNet paper (C8).** It is not stated in the source. The site currently shows it under "Year not listed".
- [ ] **C2, C3 and C4.** The source still says "camera ready submitted". Confirm they have been presented, and add their DOIs.
- [ ] **DOIs added from Crossref.** These were added because the title, the year and the full author list (in order) all matched the Crossref record. Please confirm each one.

  | Entry | DOI added |
  |---|---|
  | J16 (Journal of Supercomputing, 2023) | 10.1007/s11227-023-05064-y |
  | C7 (IEEE CCNC 2026) | 10.1109/ccnc65079.2026.11366420 |
  | C9 (IEEE MASS 2025) | 10.1109/mass66014.2025.00116 |
  | C10 (IEEE CNS 2025) | 10.1109/cns66487.2025.11194958 |
  | C11 (IEEE ICC 2025) | 10.1109/icc52391.2025.11161686 |
  | C25 (IEEE GLOBECOM 2022) | 10.1109/globecom48099.2022.10001261 |
  | C26 (IEEE MASS 2020) | 10.1109/mass50613.2020.00076 |
  | BK1 (CRC Press, 2020) | 10.1201/9781003031352-12 |

- [ ] **Near matches on Crossref, NOT added.** These records have the same title, but something else differs. Please check each one and add the DOI if it is correct.

  | Entry | Crossref DOI | What differs |
  |---|---|---|
  | J18 (IEEE TII) | 10.1109/tii.2022.3194956 | Crossref year is 2023; the source says 2022 |
  | C3 (IEEE CSCN 2026) | 10.1109/cscn71666.2026.11771524 | First author is "Pasricha" on Crossref, "Pasrich" in the source |
  | C4 (IEEE CSCN 2026) | 10.1109/cscn71666.2026.11771699 | Author order differs: Crossref has Garg before Yadav |
  | C6 (IEEE ICC 2026) | 10.1109/icc59461.2026.11587016 | Author order differs: Crossref has Zeydan first, then Aydeger |
  | C29 (ICIT 2018) | 10.1109/icit.2018.00052 | Crossref lists four authors; the source also has Shailesh Kumar |

- [ ] **Still without a DOI**, with no Crossref match: C1, C2, C5, C8, C27, C28. These are shown without a DOI button.

## 5. Links and contact

- [ ] Correct LinkedIn, GitHub, YouTube or X links, if wanted. The LinkedIn link on the faculty page does not go to a profile, so none of these are shown yet. Add them to `links:` in `src/data/profile.yaml`.
- [ ] Room number or lab location, for the Contact page (`src/data/site.ts`, `addressLines`).

## 6. Logos

- [ ] Permission and files for any institute (IIT (BHU)), funder (SPARC, ANRF, MeitY) or partner logos. Until then, all of these appear as text only.

## 7. Projects

- [ ] **Status of the MeitY project** ("Automated System for Cybersecurity Policies…"). The source only says it was awarded at IIT Mandi, so the site shows "Awarded". Change `status:` in `src/data/projects.yaml` to `ongoing` or `completed` if known.
- [ ] Start dates or periods for the SPARC, ANRF and MeitY projects, if they should be shown.

## 8. Pages not built yet

There is no confirmed content yet for a Datasets, Testbed or Events page. The README explains how to add one when there is.

## 9. Small technical notes

- The logo source file (`source-assets/Gemini_Generated_Image.png`) has a small image-generator mark in its bottom-right corner. This is not part of the logo, so the crops used on the site leave it out. A clean master file of the logo would be better.
- `robots.txt` only works at the root of a domain. If the site lives in a sub-folder, the server's own robots.txt applies.
