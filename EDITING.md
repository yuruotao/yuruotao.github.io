# Editing the site

The website reads files under `content/`. Edit them locally or directly in GitHub, then commit the changes.

**Last edited** on an individual page and in the homepage visitor widget comes from the latest Git commit to that page’s Markdown. A project collection also reflects changes to the Markdown entries it displays, including additions and removals. Building the site, changing its style or replacing a linked PDF alone leaves the date unchanged. Both production builds use full Git history. No date field is needed.

| What to change | File |
| --- | --- |
| Name, portrait, role, introductory paragraphs | `content/index.md` |
| Home news | `content/news.md` |
| Current research heading | `researchHeading` in `content/index.md` |
| Homepage research summaries | `content/research/<slug>.md` |
| Project introduction and homepage selection size | `content/projects.md` |
| Each project's card and page | `content/projects/<slug>.md` |
| Software introduction and project card | `content/projects/software.md` |
| Applications and their usage guides | `content/projects/software/<slug>.md` |
| Data source categories and introduction | `content/projects/data.md` |
| Individual data sources | `content/projects/data/<slug>.md` |
| Publication introduction and homepage selection size | `content/publications.md` |
| Each paper's citation, summary and page | `content/publications/<slug>.md` |
| Education map, degrees, awards, scores and PDF URL | `content/cv.md` |
| Public email addresses (`emails` list) and affiliation | `content/contact.md` |

## CV map

Edit `journey` at the top of `content/cv.md` in travel order. Copy a stop to add a city anywhere in the world. Enter decimal latitude and longitude (negative for south and west), city, period and note. Put translations under `zh`. The map automatically fits all stops. The PDF is independent of the map.

The CV map uses the same bundled Natural Earth outlines as the visitor map. City coordinates come from GeoNames for [Shijiazhuang](https://www.geonames.org/1795270/), [Nanning](https://www.geonames.org/1799869/) and [Tianjin](https://www.geonames.org/1792947/).

## Current research

Add one Markdown file under `content/research/` per study. Copy an existing entry for its title, order, graphical abstract (`toc`), image description (`tocAlt`) and Chinese fields. Separate the two summaries with `<!-- zh -->`. The homepage displays them in ascending order after News. These entries have no detail page and do not count as publications. Keep private manuscripts outside the repository.

## Add a project

Create `content/projects/sensor-array.md`. Use lowercase letters, digits and hyphens in the filename. Keep it stable because it sets the page URL. Start with this example.

```md
---
title: Sensor array
order: 1
featured: true
related: [softness-sensing, dynamic-vision]
zh:
  title: 传感器阵列
---

This paragraph appears on the project card and detail page.

## Methods

Write the rest of the project here.

<!-- zh -->

本段同时显示在项目卡片和详情页。

## 方法

在这里撰写项目详情。
```

The fields between the first two lines of three dashes use YAML. Quote titles containing a colon or a hash. The Chinese section and `zh` fields are optional. Missing translations use English. A file with just a Markdown heading (`# Title`) and text also works.

- The first paragraph supplies the preview. Set `summary` for a custom preview. Use `zh.summary` for a translated custom preview.
- Add `image` for a project cover and `url` for an external page. Use a direct image URL or a path under public such as `/images/portrait.png`. A Drive share page works as a link, but an image must return the actual image.
- List the filenames of related publications without the .md extension in `related`.
- Every entry appears in the full listing. Newer years sort first, then smaller `order` values. Set `featured: true` to prioritize an entry on the homepage, or `featured: false` to keep it off the homepage. The index file's `limit` sets the maximum. All files in project folders are public when deployed.

## Add an application

Copy [the TH2830 entry](content/projects/software/th2830.md) to a new file such as `content/projects/software/my-app.md`. The filename sets its anchor at `/projects/software/#my-app`. The count, jump links and entries on that page update automatically. Each application appears on the same page.

- Set `title`, `order`, `category` and a one-paragraph `summary`. Lower order numbers appear first. Translate the text fields under `zh`.
- Write the usage instructions in Markdown below the front matter. Put the Chinese version after `<!-- zh -->`. Leave the body empty for an entry without instructions.
- Remove `trace` when copying an entry unless the built-in simulated `capacitance`, `staircase` or `spectrum` example fits the application. For a screenshot instead, set `image` and `imageAlt`. Both the screenshot and the trace are optional.
- For an illustrated guide, add `guide` and `guideAlt` as in [the TH2840 entry](content/projects/software/th2840.md). Use a web image path such as `/images/software/my-guide.webp` and translate the image description under `zh`.
- Set `download` to the public Google Drive file link and `size` to the ZIP size. Use `download: null` and omit the size while a build is pending. Keep the ZIP files on Drive. The built-in `current` and `voltage` traces illustrate the 2400 and MSO5354.

## Update the data catalogue

To add a source, copy [an existing entry](content/projects/data/gpw.md) into `content/projects/data/` under a new filename ending in `.md`. Use one file per source, even if it offers several downloads. Edit the following fields.

- Set `title` and `zh.title`. Use the English category name from [data.md](content/projects/data.md). Add a new category there with its Chinese translation if needed.
- Give each provider link a `label`, an optional Chinese label in `zh`, and a public `url`. Repeat the list item for additional links.
- Write the English description on one line below the front matter and the Chinese description below `<!-- zh -->`. Keep the descriptions in plain text. A missing Chinese translation falls back to English.
- Choose an `order` number. Lower numbers appear first within each category. Categories appear in the order of their first entry.

Commit the file to update the list, search, filters and source count automatically. The links open the providers directly. The Pages document and the datasets themselves stay outside the repository.

## Learning roadmap and mathematical modeling

The two collection introductions are in `content/projects/roadmap.md` and `content/projects/modeling.md`. Every Markdown file in their matching subfolders is a separate page. Do not put the article in the parent project list. Use one file such as `content/projects/roadmap/signals.md` with these fields.

```md
---
title: Signals and Systems
category: Electrical engineering
order: 10
summary: Study signals in the time and frequency domains.
zh:
  title: 信号与系统
---

## Fourier series

Your notes here.
```

The roadmap lists courses by category and order. Add Chinese category names in the `categories` mapping in `content/projects/roadmap.md`. For a Chinese course with the same body in both languages, set `bodyLang: zh-CN` and add a translated title and summary under `zh`. Enable `math: true` for LaTeX formulas using `$…$` and `$$…$$`. Formulas are converted to MathML during the build.

For a competition report, use `content/projects/modeling/`, include a numeric `year`, and set the category to the contest name. Use `##` headings for section links. An optional `<!-- zh -->` separates the Chinese body. Without one both languages share the same notes. Images and documents in `public/archive/` link from Markdown as `/archive/...`. Native MathML and HTML tables are supported in these child pages.

## Visitor summary

Both production sites use the same [live totals](https://yuruotao.com/api/visitors). The Netlify function stores the rolling counter in the site-wide Netlify Blobs store `visitor-totals`. Deploying new Markdown keeps the counts. Google Analytics credentials are optional and independent of this counter.

The homepage shows the current UTC day and the preceding 29 days. Each successful page navigation or reload in the Vue site counts as a page view. Changing language, switching themes, jumping between headings and refreshing the map do not add views. Local previews only read the public totals. The archived HTML pages are separate.

**Most viewed page** uses the same 30-day window. It counts each published page separately, excluding the homepage and the Projects and Publications indexes. Each build generates `dist/visitor-pages.json` from the Vue routes for the Netlify function. Deleted pages drop out of the ranking. Ties resolve by page key. The widget links to the winning page using its current title in the selected language. Views recorded before page counting began contribute only to site totals.

Select a country marker, choose a country in the menu, or use **+** to open a regional map. The first zoom from the world view opens the most visited country. Select a state or province to center further zooms on it. Use **World** to return.

The counter uses the subdivision from [Netlify’s request context](https://github.com/netlify/context-and-tools/blob/main/skills/netlify-functions/SKILL.md). Each browser contributes to at most one subdivision in its latest country. Older visits and unrecognized locations appear under **Region unavailable**. Network routing and VPNs can affect these estimates. A known subdivision without an outline still appears in the list.

The browser fetches one local file for the selected country. To regenerate the source data, run `python3 scripts/prepare_regions.py INPUT_DIRECTORY` with Shapely 2.1 and PyProj 3.7 installed. Supply [Natural Earth Admin 1](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_1_states_provinces.geojson) as `world.geojson` and [Unicode CLDR subdivision names](https://github.com/unicode-org/cldr/tree/main/common/subdivisions) as `en.xml` and `zh.xml`. Keep the [Unicode license](public/unicode-license.txt) with these assets. Normal builds use the committed names and outlines.

Unique visitors are estimates. Each browser on each domain generates a random ID that expires after 30 days. Clearing local storage, changing domains or using another browser can count someone again. The counter skips known bots and honors Do Not Track and Global Privacy Control. The app stores a one-way digest of that random ID, the last UTC day seen, a mobile flag and the most recent country or region, including a recognized state or province code when available. Page counts are daily aggregates separate from browser records. It drops expired rows on the next counted visit. It never saves raw IP addresses, cities, phone numbers, precise coordinates, full user agents or browsing histories. Only aggregate counts leave the API.

Run `node --test tests/*.test.js` for isolated tests. Opening the API in a browser is read-only. Region centers come from [World Countries](https://github.com/mledoze/countries) under [ODbL](https://opendatacommons.org/licenses/odbl/1-0/).

## Add a paper

Copy `content/publications/charging-access.md` to a new filename in the same folder. Edit the title, authors, journal, numeric year, order, publisher URL, keywords, role, TOC image and summary. Remove the URL if unavailable. Use `status` for an optional publication note.

Use `summary` and `zh.summary` for one sentence about the main result. These appear on the home page, in Publications and in the highlight above the article abstract. Put the original abstract in the Markdown body. A single English abstract is shared by both languages. To include a Chinese abstract, separate the two with `<!-- zh -->` and set `zh.abstractLang: zh-CN`.

Keep each paper’s files in the matching `publications/<slug>/` Drive folder and register them as described below. Use paths beginning with `/papers/` in the Markdown so the site also works under a GitHub Pages subdirectory.

```yaml
citation: "1, 162"
doi: "10.1038/s44458-026-00179-8"
manuscript: /papers/charging-access/manuscript.pdf
si: /papers/charging-access/si.pdf
toc: /papers/charging-access/figure.png
tocAlt: Maps of inequality in access to public chargers and petrol stations
figure: 3
```

Omit `figure` for a graphical abstract. Omit `si` if no supplement exists. Set `appendix: true` for an appendix or `authorSi: true` for an author-supplied supplement. Set `version: final` for an accepted author manuscript or `version: online` for an online-first copy. Remove the version field for the published issue PDF. Only place files intended for public distribution under `public/`.

## Keywords, graphical abstracts and authorship

In a project or paper, use these fields above the Markdown body.

```yaml
keywords: [Intelligent sensing, Neuromorphic computing]
toc: /images/sensor.png
tocAlt: Diagram of the sensor and its output
```

Leave `toc: ""` for a placeholder based on the first keyword. A direct image URL also works. Keep the English keyword spelling from `content/publications.md`, which supplies the Chinese labels. The other topics are Dataset curation, Planning and Transportation science. The first paragraph is the fallback for cards without a separate summary.

Each paper should specify exactly one `role` from `first`, `co-first`, or `contributed`. List authors in publication order, separated by commas. The first-author count uses the first name in this list, ignoring trailing †, ‡ and * markers. Keep the co-first role for all shared first authorships, even when your name appears first. Those papers can count in both categories. Other papers count as contributed. The total counts each paper once. Authors matching the `author` field in `content/publications.md` appear in bold. The four counts use papers matching both active filters, including those in production.

## CV sections

The first section in each language is the education timeline. After `<!-- details -->`, each `##` heading starts a collapsed section. These sections are web-only and omitted from the short PDF.

## CV download

With `pdfSource: drive` in `content/cv.md`, the website uses the verified PDF from the Drive manifest. Web CV edits, including the narrative and awards, leave that document alone. To replace it, register the new file at `/Ruotao-Yu-CV.pdf` using the instructions below. Both sites check the file on deployment.

To generate a PDF from the web CV instead, set `pdfSource: markdown`. The renderer reads the English content before `<!-- details -->`. For a local refresh, install the packages in `requirements.txt` and run `python scripts/cv.py` before building.

## Files on Google Drive

Only put material intended for public visitors in the four shared website folders. Anyone with a link can view their contents. The home folder holds the portrait. The cv folder holds certificates and a copy of the CV. The publications and projects folders follow the page names, with one folder per paper, course, or modeling report.

Markdown continues to use site paths such as `/papers/charging-access/figure.png`. The small `content/drive-assets.json` manifest maps each path to a Drive file ID, size, and SHA-256 checksum. To add or replace a file, upload it in Drive, copy its individual file link and run the following command with the actual local filename and link.

```sh
python3 scripts/register_asset.py /papers/my-paper/figure.png ~/Downloads/figure.png 'https://drive.google.com/file/d/FILE_ID/view'
```

Commit the manifest and the Markdown. A text-only edit just needs the Markdown commit. When replacing a file, keep the old version available until the new deployment passes. The site only publishes versions whose checksums match. Removing a file also requires removing its entry and any references.

Visitors request the files through the site's own paths. Netlify retrieves them from Drive, verifies the bytes and caches them. Range requests and failed Drive requests use the verified build copy. GitHub Pages is static and uses those same build copies. The PDF reader and site icons are bundled locally. The CV download uses the source selected in `content/cv.md`.

The download cache under `public/` is ignored by Git. The two build commands populate it automatically. A clean development setup needs Python 3, curl and Git as well as Node. For a separate backup folder, run `python3 scripts/prepare_drive.py ~/Downloads/website-yuruotao` with a new destination.

## Website archive

The Projects page links to `/old-yuruotao.github.io/`. The production build retrieves the pinned commit from the previous public repository and repairs its root-relative links for this subdirectory. The old files stay out of the new Git history. For an offline build, set `ARCHIVE_SOURCE` to an existing clean checkout of that commit.

## Preview and publishing

Use Node 22. Run `npm ci` after cloning, then `npm run dev` for local editing. Run `npm run build` to write static pages to `dist/` and `npm run preview` to serve that build.

Push reviewed changes to the main branch to publish. Check both the Netlify production deployment and the GitHub Pages workflow. The public domain is yuruotao.com.
