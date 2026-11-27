# TA SERIES — Website Copy (GitHub-ready)

Exact copy of https://taseries.com/ downloaded 2026-11-27.
Nothing was redesigned. This is the sandbox copy: review it here first,
fix things here, and only then apply the approved changes to the live site.

## What is in this folder
- 39 HTML pages (home, study materials, results, past papers, practice
  tests, GPA calculator, 2 quizzes, 22 practice tests, about/contact/
  privacy/terms/copyright, MDCAT, nursing entrance, NCLEX)
- style.css, labels.js, app-mode.js, data.js, tree.js
- favicon.png, og-image.png, images/ta-series.jpg
- robots.txt, sitemap.xml
- Total: 49 files, about 5.7 MB

## Important: the PDFs are NOT in this folder
All study files, results and books link out to Google Drive and GoFile.
That is how the live site works too — the site itself hosts no PDFs.
So this copy works exactly the same on GitHub Pages, with no files to upload.

## How to put this on GitHub Pages
1. Create a new public repository on GitHub, e.g. `taseries-copy`
   (or `taseries-website`).
2. Upload all files in this folder to the repository root (not in a subfolder).
3. In the repository: Settings > Pages > Build and deployment >
   Source: "Deploy from a branch", Branch: `main`, Folder: `/ (root)`.
4. Save. After about a minute the site is live at:
   `https://<your-github-username>.github.io/taseries-copy/`
   That `<username>.github.io` address is the GitHub domain/subdomain.
5. To use your own subdomain instead, e.g. `test.taseries.com`:
   add a file named `CNAME` containing `test.taseries.com`, then add a
   DNS CNAME record for `test` pointing to `<username>.github.io`.
   Do NOT point your main `taseries.com` domain here until you approve
   the copy — the live site stays on Cloudflare Pages until then.

## If the repository is named <username>.github.io
Then the same files at the repository root go live at
`https://<your-github-username>.github.io/` with no `/taseries-copy/` path.

## Notes from the copy
- Live site is hosted on Cloudflare Pages (taseries.pages.dev, see sitemap.xml).
  GitHub Pages is only the test copy, as requested.
- Do not edit the live site from this folder. Edit here, review, then
  copy only the approved change to the live site.
