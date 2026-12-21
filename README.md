# Tech Sky · Jayesh Kumar Singh

[Portfolio](https://jayesh049.github.io/tech-sky-portfolio/) · [Project overview](https://jayesh049.github.io/tech-sky-portfolio/overview.html) · [Two-page resume](https://jayesh049.github.io/tech-sky-portfolio/Resume.pdf) · [Contributing](CONTRIBUTING.md)

The homepage opens the original interactive portfolio with its animated introduction, WebGL technology demos, four-step review deck, video and contact form. A project overview in the footer works without JavaScript. Existing lab links still work.

![Desktop overview with project and resume actions](docs/home.jpg)

## Architecture

```mermaid
flowchart TD
  Build[Vite build] --> Home[Project overview]
  Build --> Lab[Interactive homepage]
  Home --> Resume[Resume PDF]
  Home --> Links[Code and case studies]
  Home --> Lab
  Lab --> Scenes[Technology scenes]
  Lab --> Deck[Review deck]
  Lab --> Form[Contact form on request]
  Scenes --> Graphics[Optional WebGL renderer]
```

The overview uses native links and disclosures. The homepage uses React, Zustand, GSAP and React Three Fiber. The browser loads fonts from the deployed site. Attribution and license text accompany those files. The email link works independently of the optional external form service.

## Run and check

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npx playwright install chromium
npm run dev
```

For a production build and browser checks, use a POSIX shell.

```sh
export VITE_BASE=/tech-sky-portfolio/
npm run build
npm run test:site
npm run preview
```

In PowerShell, set `$env:VITE_BASE = "/tech-sky-portfolio/"` before the build, test and preview commands. Use the path printed by Vite. If Chromium is already installed, set `CHROME_PATH` to its executable for the test.

The test starts a local preview. It checks navigation, keyboard controls, horizontal overflow at ten widths, local images, structured data and the downloaded PDF. It checks all 20 lab cards on a touch viewport without WebGL, exercises the reduced-motion animation opt-in and reset, replays the review deck and intercepts form requests for both rejection and acceptance. It does not test inbox delivery or third-party service uptime. The original experimental probes in scripts target earlier designs.

## Edit

| Path | Responsibility |
| --- | --- |
| overview.html and src/portfolio.css | Overview, metadata, case studies, responsive layout and keyboard focus |
| index.html, lab.html and src/main.jsx | Interactive entry point, local fonts and styles |
| src/data/profile.js and src/data/techStory.js | Lab project descriptions, roles and technology examples |
| src/ui/ and src/scene/ | Code panels, accessible deck and graphics |
| public/Resume.pdf | One public resume shared by both pages |
| scripts/test-portfolio.mjs | Browser and download checks |

After changing technology definitions or examples in src/data, run `npm run prepare:assets` and review the generated logo and token changes. The scenes illustrate a sequence. They do not run uploaded source code.

## GitHub Pages

The Pages branch is `gh-pages`. Publish the contents of the verified dist directory at that branch's root through a separate release pull request. Preserve the branch history. Check the public homepage, lab fragment links and SHA-256 of Resume.pdf after publishing. To roll back, revert the release merge in a fresh branch and review the resulting diff before merging it into gh-pages.

For another deployment path, change VITE_BASE, the canonical and social URLs, the JSON-LD profile, the sitemap and the resume links. A repository-level robots.txt cannot set policy for the host root.

## Preserving the interactive homepage

The initial bundle runs the introduction, page peel, film and navigation. The sky section requests the WebGL renderer within one viewport of the skills section. Its context stays mounted for return visits. Keep shared helpers such as logo URLs independent of Three.js so a small import cannot pull the renderer into the initial bundle.

- Test the root path with motion enabled. Check intro replay, background playback and the skills scene. Scroll away and back, then check that the canvas frame count advances again.
- Open the three project questions with the keyboard. Each answer links to a review, evaluation record or controller.
- Test the section links and resume on a phone. The automated walkthrough also verifies the interface when WebGL is unavailable.

### Continuous WebGL playback

Run `npm run build` followed by `npm run test:playback` with the same VITE_BASE value for both commands. Install Playwright Chromium first as described above. Allow about seven minutes for the real-time run.

The test uses a single Chromium page at 390 × 780 and a software WebGL2 context. It visits all 20 technology choices in reverse order. For each one it waits for every stage from selection through expertise, checks the frame counter and displayed canvas bounds, then advances. It also checks the final summary and reset, and fails on navigation, context loss, buffer resizing or console errors. No animation is skipped or sped up.

The mobile stage varies in height as panels open and close. The WebGL and particle buffers stay sized to the viewport. The projection and 2D transforms use the current display dimensions so the two layers stay aligned. Actual viewport changes can still resize the buffers.
