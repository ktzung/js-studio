# Deployment

## Platform: GitHub Pages

URL: https://ktzung.github.io/js-studio/

Repository: https://github.com/ktzung/js-studio

Pages source: branch `main`, folder `/docs`. GitHub builds and publishes this folder after a push; no separate hosting account or server is required.

## Build and deploy

Run `npm test` and `npm run build`; serve the repository locally and verify `/docs/`, `/docs/qa.html` and `/docs/qa-foundations.html`. Commit source and the generated `docs/` together, then `git push origin main`. Check the latest Pages build against the pushed commit and test the public URL.

The build recreates `docs/`; edit assets in `web/` or `src/`. This deployment guide is copied from `web/deployment.md`. No environment variables or custom domain are configured.

The generated HTML gives the app bundle and styles a version derived from their content. A changed asset therefore receives a new URL instead of reusing a previously cached version.

## Rollback

Revert the affected commit, rebuild, verify, commit the generated output and push. Avoid rewriting shared history. Progress is local to the browser and is not part of deployment data.
