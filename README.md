# QSecAI Lab website

The public website of **QSecAI, the Quantum Security & AI-Driven Cybersecurity Lab**, Department of Computer Science and Engineering, IIT (BHU) Varanasi.

The site is a set of plain web pages: no database, no server code, no cookies and no trackers. Everything you see comes from a few text files in `src/data/`. To add a paper, a student or a news item, you edit one of those files and rebuild. You never need to touch the page design.

---

## Contents

1. [What you need](#1-what-you-need)
2. [Run the site on your computer](#2-run-the-site-on-your-computer)
3. [Where the content lives](#3-where-the-content-lives)
4. [Add a paper](#4-add-a-paper)
5. [Add a student or member](#5-add-a-student-or-member)
6. [Add a news item](#6-add-a-news-item)
7. [Add photos](#7-add-photos)
8. [Other common edits](#8-other-common-edits)
9. [Check your changes](#9-check-your-changes)
10. [Publish on GitHub Pages](#10-publish-on-github-pages)
11. [Publish on a university server](#11-publish-on-a-university-server)
12. [If something goes wrong](#12-if-something-goes-wrong)
13. [For developers](#13-for-developers)

---

## 1. What you need

- **Node.js 22 or newer**, from <https://nodejs.org> (choose the "LTS" installer). It includes `npm`.
- A text editor. Any editor works; VS Code is a good free choice.

You type commands in a terminal: on Windows that is "Terminal" or "PowerShell", on macOS "Terminal". First go to this folder, for example:

```bash
cd path/to/qsec_ai_website
```

## 2. Run the site on your computer

You only need to do this once:

```bash
npm install
```

Then, each time you want to work on the site:

```bash
npm run dev
```

Open <http://localhost:4321> in your browser. While this runs, the page updates by itself each time you save a file. Press `Ctrl + C` in the terminal to stop it.

## 3. Where the content lives

| File | What it holds |
|---|---|
| `src/data/publications.yaml` | All papers |
| `src/data/people.yaml` | Lab head, PhD scholars, MS/MTech students, alumni |
| `src/data/profile.yaml` | Dr. Yadav's profile page: bio, education, experience, awards, teaching, service, links |
| `src/data/news.yaml` | News items (also feeds the RSS feed) |
| `src/data/talks.yaml` | Invited talks and research visits (profile page) |
| `src/data/projects.yaml` | Funded projects |
| `src/data/collaborators.yaml` | International collaborators |
| `src/data/themes.yaml` | The four research themes |
| `src/data/join.ts` | Openings and how to apply |
| `src/data/handshake.ts` | All text in the 5G-AKA handshake figure |
| `src/data/research.ts` | Application areas, methods and tools, Research page intro |
| `src/data/site.ts` | Lab name, tagline, address, email, menu, footer links, hero photo |
| `site.config.mjs` | The web address of the site (see sections 10 and 11) |

The `.yaml` files are plain text. A few rules:

- Indentation matters. Use **spaces, not tabs**, and line things up exactly as in the entries around them.
- If a title contains a colon (`:`), put the whole title in double quotes: `title: "SKAP-NS: A Symmetric Key-Based ..."`
- Lines starting with `#` are notes and are ignored.

When the site is built, every file is checked. A mistake, such as a misspelt theme tag, stops the build with a message that names the file and the field.

## 4. Add a paper

Open `src/data/publications.yaml`. Copy an existing entry of the same type, paste it **at the top of its section** (journal, conference or book chapter), and change the values.

**Journal article**

```yaml
- id: J20
  type: journal
  title: "Your Paper Title: With a Colon, So It Is in Quotes"
  authors: [Firstname Lastname, Awaneesh Kumar Yadav, Another Author]
  venue: IEEE Transactions on Network and Service Management
  volume: "24"
  number: "1"
  pages: 100–115
  year: 2027
  doi: 10.1109/TNSM.2027.1234567
  themes: [pqc, 5g6g]
```

**Conference paper**

```yaml
- id: C30
  type: conference
  title: A New Post-Quantum Handshake for 6G Slices
  authors: [Student Name, Awaneesh Kumar Yadav, Madhusanka Liyanage]
  venue: IEEE ICC 2027
  location: Paris, France
  year: 2027
  themes: [pqc, 5g6g]
```

Notes:

- `id` must be new. Use the next free number: J20, C30, BK2 and so on.
- Write the lab head's name as **Awaneesh Kumar Yadav**. It is then shown in bold.
- `themes` can be any of `pqc`, `5g6g`, `ai`, `privacy`. The paper then appears on those theme pages automatically.
- Give only the DOI itself (`10.1109/...`), not a `https://doi.org/` link. If there is no DOI, leave the line out and the DOI button is not shown.
- Optional fields: `location`, `volume`, `number`, `pages`, `article`, `publisher`, `note` (for example `note: Poster`).
- The BibTeX entry, the "Download all (.bib)" file, the year groups, the counts and the "New" pill on the home page all update by themselves. The newest paper (highest year, then the top of the file) becomes the "New" pill.

## 5. Add a student or member

Open `src/data/people.yaml` and add an entry:

```yaml
- id: firstname-lastname
  group: phd            # head | phd | ms | alumni
  order: 5              # position within the group, lowest first
  name: Firstname Lastname
  role: PhD scholar
  institute: IIT (BHU) Varanasi
  topic: Post-quantum authentication   # optional
  note: Joined 2027                    # optional
```

When a student graduates, change `group: phd` to `group: alumni` and update `role`, for example `role: PhD, completed`.

To add an international collaborator, add a line to `src/data/collaborators.yaml`:

```yaml
- { id: lastname, order: 16, name: Prof. Firstname Lastname, institution: University Name, country: Country }
```

## 6. Add a news item

Open `src/data/news.yaml` and add an entry. The order in the file does not matter; the site sorts by date.

```yaml
- id: 2027-01-icc-paper
  date: 2027-01            # YYYY-MM, or YYYY-MM-DD if the day matters
  kind: paper              # paper | talk | visit | grant | people
  title: Paper accepted at IEEE ICC 2027
  body: Our paper on post-quantum slice authentication was accepted at IEEE ICC 2027.
  link: /publications/#C30   # optional: a page on this site, or a full https:// address
```

The news item also appears in the RSS feed (`/rss.xml`). For an invited talk, add it to `src/data/talks.yaml` too, so it shows on the profile page.

## 7. Add photos

Use only photos that the people shown have agreed to publish. Please do not use AI-generated pictures of people.

**A member's photo**

1. Save it as JPG or PNG, roughly square, at least 600 × 600 pixels.
2. Put it in `src/assets/people/`, for example `src/assets/people/devanshi-goswami.jpg`.
3. In `src/data/people.yaml`, add a `photo:` line to that person:

   ```yaml
   - id: devanshi-goswami
     ...
     photo: devanshi-goswami.jpg
   ```

The site makes small, fast versions of the photo by itself. If the file name is wrong, the build stops and tells you.

**Group photo in the home page hero**

1. Put a wide photo (at least 1920 pixels across) in `src/assets/photos/`, for example `group-2027.jpg`.
2. In `src/data/site.ts`, fill in:

   ```ts
   export const hero = {
     heroPhoto: 'group-2027.jpg',
     heroPhotoAlt: 'Members of the QSecAI lab outside the CSE department, January 2027',
     heroPhotoCredit: '',
   };
   ```

The emblem artwork is then replaced by the photo, with a dark overlay so the white text stays readable. To go back, set `heroPhoto: ''`.

## 8. Other common edits

- **Openings closed?** In `src/data/join.ts`, set `open: false`.
- **Change the address, email or tagline:** `src/data/site.ts`.
- **A new project:** copy an entry in `src/data/projects.yaml`. `status` is `ongoing`, `completed` or `awarded`. Do not add grant amounts.
- **Handshake figure wording:** `src/data/handshake.ts`. Everything the figure says is in that one file.
- **Regenerate the logo images** after replacing `source-assets/Gemini_Generated_Image.png` with a new master: `npm run images`.
- **Add a page later** (for example Datasets, Testbed or Events): create `src/pages/datasets.astro` by copying `src/pages/projects.astro`, then add it to `nav` in `src/data/site.ts`. For a list of items, add a YAML file in `src/data/` and a matching block in `src/content.config.ts`, following the existing ones.

## 9. Check your changes

Before publishing, run:

```bash
npm run build
```

This checks every data file and builds the finished site into the `dist/` folder. If it ends with `Complete!` and no red errors, everything is fine.

To look at the finished site exactly as visitors will see it:

```bash
npm run preview
```

To check that no internal link is broken:

```bash
node scripts/check-links.mjs dist /
```

## 10. Publish on GitHub Pages

This is the easiest option. Every change you push goes live a minute or two later.

1. Create a repository on GitHub and push this folder to it (branch `main`).
2. On GitHub, open the repository's **Settings → Pages**. Under **Source**, choose **GitHub Actions**.
3. Push any change to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
4. The address appears under **Settings → Pages**, for example `https://<user>.github.io/<repository>/`.

The workflow sets the address and the sub-folder by itself, so `site.config.mjs` does not need changing for GitHub Pages. To use your own domain, set it under **Settings → Pages → Custom domain**.

## 11. Publish on a university server

The site is a folder of plain files that any web server (Apache, Nginx, IIS) can serve.

1. **Set the address.** Open `site.config.mjs` and set:
   - `DEFAULT_SITE_URL` to the server address, for example `'https://www.iitbhu.ac.in'`.
   - `DEFAULT_BASE_PATH` to the sub-folder, for example `'/dept/cse/qsecai/'`, or `'/'` if the site has its own domain.

   You can also leave the file alone and set these for one build only:

   ```bash
   # macOS / Linux
   SITE_URL=https://www.iitbhu.ac.in BASE_PATH=/dept/cse/qsecai/ npm run build
   ```

   ```powershell
   # Windows PowerShell
   $env:SITE_URL='https://www.iitbhu.ac.in'; $env:BASE_PATH='/dept/cse/qsecai/'; npm run build
   ```

2. **Build:** `npm run build`
3. **Copy** everything *inside* `dist/` into the server folder that matches the sub-folder (for example `/var/www/html/dept/cse/qsecai/`).
4. **The "page not found" page.**
   - On **Apache**, the settings file `.htaccess` (kept in `server/`, copied into `dist/` by the build) goes up with the site. It is a hidden file, so make sure your copy tool includes hidden files. If the site is in a sub-folder, edit its `ErrorDocument` line to point to that folder's `404.html`, for example `ErrorDocument 404 /dept/cse/qsecai/404.html`.
   - On **Nginx**, ask the server administrator to add:

     ```nginx
     location /dept/cse/qsecai/ {
         try_files $uri $uri/ =404;
         error_page 404 /dept/cse/qsecai/404.html;
     }
     ```

To test a sub-folder build on your own computer first:

```bash
npm run build:subfolder                           # builds into dist-subfolder/ for /qsecai/
node scripts/check-links.mjs dist-subfolder /qsecai/
```

## 12. If something goes wrong

| Message or problem | What to do |
|---|---|
| `publications → J1 data does not match collection schema` … `themes.0: Invalid option` | A theme tag is misspelt. Use only `pqc`, `5g6g`, `ai`, `privacy`. |
| `Give only the DOI` | Remove `https://doi.org/` from the `doi:` line. |
| `Use YYYY-MM` | Dates in news and talks must look like `2027-01`. |
| `Photo "..." was not found` | Check the file name and that the file is in `src/assets/people/` (or `src/assets/photos/` for the hero). |
| `YAMLException` / `bad indentation` | A line is indented with a tab or by the wrong amount. Compare with the entry above it. A title with a colon needs quotes. |
| Styles or images missing on the server | `SITE_URL` or `BASE_PATH` does not match where the files were copied. Rebuild with the right values. |

## 13. For developers

- Built with [Astro](https://astro.build) 7 and TypeScript, fully static output. There is no front-end framework; small enhancements use plain scripts inside the components.
- **Design tokens:** all colours, type, spacing and radii are in `src/styles/tokens.css`, including the dark theme. Base styles are in `src/styles/global.css`.
- **Content:** collections with Zod schemas are in `src/content.config.ts`; the data is in `src/data/*.yaml`.
- **Links:** every internal link and asset goes through `url()` in `src/lib/url.ts`, so the site works in a sub-folder.
- **BibTeX** is generated from the data in `src/lib/publications.ts`. Structured data (`ResearchOrganization`, `Person`, `ScholarlyArticle`) is in `src/lib/jsonld.ts`.
- **Fonts:** Hanken Grotesk and JetBrains Mono are self-hosted through Fontsource packages. The site makes no third-party requests.
- **Behaviour without JavaScript:** the full publication list is in the HTML; filters, the BibTeX toggle and the theme switch are enhancements. The handshake switch works with CSS alone. On phones the menu falls back to a visible row of links.
- **Scripts:** `npm run dev`, `npm run build` (type check + build), `npm run build:subfolder`, `npm run preview`, `npm run images`.
