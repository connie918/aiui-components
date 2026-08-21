# AIUI Components — Deployment Notes

## Target

- Public domain: `aiuicomponents.com`
- Site type: static documentation and interactive preview site
- Package registry: npm, package name `@aiuicomponents/components`

## Before deployment

- [x] Choose the hosting provider: Vercel.
- [x] Confirm the DNS provider: Spaceship nameservers (`launch1.spaceship.net`, `launch2.spaceship.net`).
- [x] Configure and verify a Vercel preview deployment.
- [x] Verify the production build in a clean environment.
- [x] Check bilingual content and representative component interactions.
- [x] Check copy actions and install commands.
- [x] Confirm no private source paths or internal links appear in the public build.

## Domain connection

The final DNS records should be added only after the hosting provider and production deployment are confirmed. Do not store passwords, API keys, or account recovery codes in this file.

## Release sequence

1. Build and test the package.
2. Deploy the documentation site to a preview URL.
3. Review representative components in Chinese and English.
4. Publish the npm package after the license gate passes.
5. Connect `aiuicomponents.com`.
6. Recheck the production domain, package install, copy-paste output, and source notices.

## Current external state

- Vercel account: `conniehuang1118-lab`, team `conniehuang1118-labs-projects`.
- No existing Vercel project or domain entry was found for AIUI before setup.
- npm publisher `conniehuang` is authenticated with 2FA and owns the `aiuicomponents` organization.
- `@aiuicomponents/components@0.1.0` is published publicly with the `latest` tag and MIT license.
- Vercel uses `npm run build:vercel`; the Sites-specific packaging step is intentionally excluded from Vercel builds.
- Vercel Web Analytics is enabled. The SPA fallback excludes `/_vercel/*` so Analytics endpoints are never rewritten to `index.html`.
- Production deployment `dpl_BRMykeH5nzXtULucpTg76EWQuurX` is `READY`.
- Production aliases include `https://aiuicomponents.com` and `https://aiui-components.vercel.app`.
- Custom domains `aiuicomponents.com` and `www.aiuicomponents.com` are attached, DNS-verified, and return HTTPS 200.
- Web Analytics is enabled from the August 20, 2026 production deployment onward. The dashboard is `https://vercel.com/conniehuang1118-labs-projects/aiui-components/analytics`.
- Spaceship records: `@ A 216.198.79.1`, `@ A 64.29.17.1`, `www CNAME 2180867547580914.vercel-dns-017.com`.
