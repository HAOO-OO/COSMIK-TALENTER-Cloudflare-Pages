# COSMIK TALENTER website

Extract this archive and push its contents to the root of a GitHub repository. In Cloudflare, open Workers & Pages, create a Pages project, connect the repository, and select the production branch.

| Pages setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `node build.mjs` |
| Build output directory | `public` |
| Root directory | Repository root |

For a custom domain, set `SITE_URL` to its full HTTPS origin. By default the build uses `CF_PAGES_URL`. Deploy again after changing the domain or bindings.

## Contact form

Set `RESEND_API_KEY` as an encrypted secret in Pages. Set `CONTACT_FROM_EMAIL` to a sender verified by Resend and `CONTACT_TO_EMAIL` to `ysy@psylos1.com`. Configure each environment where email delivery is needed. The Pages Function at `/api/contact` reports unconfigured delivery until those values are set.

## Media

The two HOOOD videos and the 18-page project plan are optimized for the Pages asset size limit. All three are included in `public/assets`.
