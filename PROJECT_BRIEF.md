# Robert Parker portfolio rebuild

Build a personal engineering portfolio for applied AI, automation, solutions engineering and forward deployed engineering. Lead with Robert’s strongest current evidence: published papers, active AI research and recognition at work. Show what he investigated or built, his contribution, and the results he can substantiate. Give the portfolio a fresh scientific and editorial design. The homepage leads with applied AI work and supports it with deployed tools, peer-reviewed research and active experiments. Place award details under Experience and confirm the wording before release. Use the original site as a source for technical features and selected content. Feature projects Robert has worked on, with scope and credit stated clearly.

## Verified baseline

- The [live GitHub Pages site](https://parkerro-dev.github.io/) returned HTTP 200 on 5 December 2026 and still leads with undergraduate copy.
- The [original repository](https://github.com/parkerro-dev/parkerro-dev.github.io) uses Create React App, React 18, React Router 6 and Chakra UI. Its hash routes include #/projects, #/project/:projectId, #/college and #/note/:noteId.
- Markdown is served from public/Markdown. React Markdown renders it with remark-math and rehype-katex. Notes also use GFM and remark-wiki-link with note permalinks. Project pages have their own wiki-link target. Test aliases, missing targets and what the old site actually renders as links before adding generated backlinks.
- Local legacy/source-2022 preserves master at 55bbd5a. Local legacy/pages-build preserves gh-pages at 38a0015, including the built site and Markdown. The source has public/CNAME while the Pages branch tip removes CNAME. Confirm the active Pages source and domain settings before any release. The public asset manifest matched the preserved Pages build byte for byte. Confirm the rollback procedure against the active Pages settings before release.
- The [original planning chat](chatgpt-conversation://6b14766c-c7cc-83ed-933e-d9cd5a892286) records the broader positioning and initial project ideas.

## Site structure

- **Home** introduces Robert, includes his background and public contact links, and features work in the same order as the navigation.
- **Experience** summarises confirmed roles, responsibilities and approved work awards. For each award, confirm the official name, issuer, year and what Robert was recognised for. Add a CV only after Robert approves the exact file.
- **AI Lab** leads with active AI research. Give each project a research question, current stage, Robert’s role and available evidence. Label prototypes and planned investigations clearly.
- **Scientific Contributions** has a dedicated Publications section with verified citations and publisher or DOI links. It can also carry technical write-ups, diagrams, equations and selected reviewed Obsidian notes.
- **Projects** presents selected builds with the problem, contribution, implementation, outcome and available evidence.

## Content inventory

| Topic | Working status | Treatment |
| --- | --- | --- |
| Published papers | Published, per Robert | Three 2025 journal papers verified against the public thesis bibliography and linked by DOI |
| Work awards | Received, per Robert | October 2026 recognition for a bill-of-costs extractor. Confirm the official award name and employer-approved wording before publication |
| Active AI research | In progress, per Robert | Local LLM reasoning benchmark in progress. A separate webcam gaze-control prototype is featured with its current scope |
| LLM document extraction | Reported as deployed | Hold out of the build pending approval of anonymised copy |
| Cashflow projector | Reported as delivered | Hold out of the build pending approval of anonymised copy |
| AI image detection | Planned in the original discussion | Lab proposal until Robert confirms progress |
| Eye tracking and lip reading | Proposed in the original discussion | Camera-only gaze selection is documented in the local prototype. Lip reading remains planned |
| Self-hosted infrastructure | Reported as operational | Confirm publishable scope and omit private configuration, addresses and access details |
| Events Clinic | Reported as built | Verify Robert’s contribution, current version and any public demo before featuring |
| In-browser 2D physics simulation | Deferred | Revisit when Robert is ready to build it |
| Original portfolio | Verified live and preserved | Candidate write-up on teaching himself React and building a technical publishing workflow |

Keep NTMA data, client details, internal screenshots, code and unapproved metrics out of the repo and previews. Obtain employer approval of the exact anonymised case studies and Robert’s explicit approval before public release.

## Implementation sequence

1. **Foundation.** Keep the starter under rebuild/ while the original lives at the repo root. Add Astro content collections and layouts in TypeScript. Build the five primary static routes, shared navigation, typography and theme tokens from a fresh layout. Prioritise the homepage and its linked Publications, Lab and Experience entries. Use Tailwind for shared layout and theme styles. Use React islands only for demos or controls that benefit from hydration.
2. **Prove migration.** Inventory legacy slugs, Markdown assets and links. Pilot one project and one equation-heavy note. Add MDX, remark-math and rehype-katex with the KaTeX stylesheet. Resolve wiki links against reviewed content with stable slugs, aliases and warnings for unresolved targets. Add backlinks if readers benefit. Preserve original content in Git and consider a clearly linked archive for unmigrated pages. Map known hash URLs in the browser since a server cannot see the fragment. Verify direct URLs, unknown legacy links and asset paths.
3. **Build the content.** Use editorial layouts, a readable line length, graphite and off-white themes, restrained accents and diagrams that explain the work. Label project status visibly. Add only accessible demos that sharpen the story, with a static explanation or fallback.
4. **Verify the preview.** Check static build, routes, keyboard navigation, focus, contrast, responsive layouts, reduced motion, equations, links and both themes. Review every claim, screenshot and link for accuracy and publication consent.
5. **Prepare the release.** Design build checks and Pages deployment through GitHub Actions using the official Astro Pages guide. Keep deployment disabled until Robert explicitly approves publishing. Verify Pages settings and rollback before switching production.

[Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)

## Local preview

Use Node 22.23.5 as pinned in rebuild/.nvmrc. From rebuild/, run npm ci, npm run dev, then npm run build to check static output. Run npm run check and npm run build to verify the site. The preview has all five main pages, Robert’s headshot, a local benchmark write-up, and three verified publication entries. Legacy redirects, Obsidian migration and release approval remain separate milestones.

## GitHub Pages release

The local Portfolio Pages workflow builds only rebuild/ and packages its static output. Its manual run defaults to build-only. The deploy job requires the Publish option and a run from the default branch.

1. Review the local preview and final public wording. Confirm the award wording and any employer case studies that will go live. Verify that old project and college-note bookmarks open the preserved site under /legacy/.
2. After Robert approves a public push, push the reviewed branch and merge it into the repository’s default branch. The current local record identifies master as the default. Keep the existing gh-pages branch as the rollback copy.
3. In GitHub Actions, run Portfolio Pages with Publish unchecked. Confirm the checks pass and the build contains only the intended site files.
4. After Robert approves deployment, record the current settings under Settings → Pages, including the source and any custom domain. Select GitHub Actions as the publishing source. Run Portfolio Pages from the default branch with Publish checked.
5. Verify the homepage, AI Lab, publications and agreed legacy links at the live root. If rollback is needed, restore the recorded Pages settings. If the prior source was gh-pages at the root, restore that selection and verify the legacy homepage and build manifest. The local rollback reference is legacy/pages-build at 38a0015.

[GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
