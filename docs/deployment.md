# Deployment

## Platform: GitHub Pages

URL: https://ktzung.github.io/js-studio/

Repository: https://github.com/ktzung/js-studio

Pages source: branch `main`, folder `/docs`. GitHub builds and publishes this folder after a push; no separate hosting account or server is required.

## Build and deploy

Run `npm test` and `npm run build`; serve the repository locally and verify `/docs/`, `/docs/qa-problems.html`, `/docs/qa-exports.html`, `/docs/qa-responsive.html`, `/docs/qa.html` and `/docs/qa-foundations.html`. Commit source and the generated `docs/` together, then `git push origin main`. Check the latest Pages build against the pushed commit and test the public URL, the default `#bai-toan` route and a lesson such as `#bai-toan/p13/explore`.

The build recreates `docs/`; edit assets in `web/` or `src/`. This deployment guide is copied from `web/deployment.md`. No environment variables or custom domain are configured.

The generated HTML gives the app bundle and styles a version derived from their content. A changed asset therefore receives a new URL instead of reusing a previously cached version.

The build also creates 60 standalone projects under `docs/examples/p01` through `p60`, including source and starter ZIP files. Source notes in `web/journals/` are copied to `docs/journals/`. Learning code is Vanilla JavaScript; REST in the two API lessons is explicitly mocked. No backend credentials, student records or private submissions are deployed.

## Rollback

Revert the affected commit, rebuild, verify, commit the generated output and push. Avoid rewriting shared history. Progress is local to the browser and is not part of deployment data.
