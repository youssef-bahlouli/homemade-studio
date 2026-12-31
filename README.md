# Homemade Studio

The studio's site: project catalog, project pages, docs, downloads, team and the client brief.

## Commands

```
npm install
npm run dev      # work on the site, http://localhost:4200
npm run build    # map downloads, build, compress -> dist/studio/browser
npm start        # serve the build, http://localhost:4300 (or PORT)
```

## Change the content

| What | Where |
|---|---|
| Studio name, contact email, WhatsApp number, lead | `src/app/data/studio.ts` |
| Projects: price, devices, offline or online, images | `src/app/data/projects.ts` |
| All text, one file per language | `src/app/i18n/en.ts`, `ar.ts`, `ary.ts` (Darija) |
| Order of the guides | `src/app/data/docs.ts` |
| Icons and screenshots | `public/projects/` |
| Colors and type | top of `src/styles.scss` |

The site opens in Darija until the visitor chooses another language (`MAIN` in `src/app/i18n/i18n.ts`).
A text missing from one language stops the build. Add `?lang=ar`, `?lang=ary` or `?lang=en` to a link to
open the site in that language.

The public pages never mention how a product is built. Kotlib is the exception: its buyers need to know it is for Flutter.

## Icons

The logo is in `icons/`: the SVG for code and websites, PNGs from 16 to 1024 pixels, and `icons/android/res` for
Android and Kotlin projects. Copy the contents of `res` into the app's `src/main/res`, then use `@mipmap/ic_launcher`
as the app icon, or `painterResource(R.drawable.ic_homemade_studio)` in Compose.

## Downloads

Each project has a folder in `downloads/` named after its `id`. Put its files there and run
`npm run build`: they appear on the project page and on Downloads. Known types are apk, exe, msix,
dmg, AppImage, deb, zip and pdf. A project without files shows "Coming soon".

The files are ignored by git because they are too large for it. To publish them:

1. Create a release in a **public** GitHub repository (a private one refuses visitors).
2. Set `releaseBaseUrl` in `downloads/config.json` to
   `https://github.com/<owner>/<repo>/releases/download/<tag>`.
3. Run `npm run build`. File names must be unique across projects.
4. Upload the files: `gh release upload <tag> <files> --repo <owner>/<repo>`.
5. Commit `downloads/manifest.json`. Deploys read it, since they do not have the files.

### Paid apps

A project with `pricing: 'license'` in `projects.ts` is sold. Its page and Downloads offer a license by email
instead of the file. `angular.json` must list its folder under `ignore` for `downloads`; the build stops if it does not.
Do not upload paid files to a public release: anyone with the link can download them.

## Deploy

`netlify.toml` is ready for Netlify. Any host with Node 22 or newer can run `npm run build` and `npm start`.
