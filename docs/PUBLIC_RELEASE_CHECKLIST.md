# AIUI Components — Public Release Checklist

## Ownership and provenance

- [x] Confirm AIUI Components as the copyright holder for the current original code.
- [x] Verify dependency licenses from shipped package or repository license files.
- [x] Keep required copyright, attribution, NOTICE, and license text.
- [x] Confirm that the catalog exposes eleven AIUI-original entries and the package exposes their 24 implementations.
- [x] Remove company branding, internal URLs, private Figma links, and company data.

## License policy

- [x] Root `LICENSE` states that MIT applies to AIUI-original code only.
- [x] `THIRD_PARTY_NOTICES.md` lists current external dependencies and audited reference sources.
- [x] Components with unknown or incompatible redistribution terms are excluded from npm and full copy-paste.
- [x] Classify Tetris Loader and the other AI-generated implementations as AIUI-assisted original source under the AIUI MIT license.
- [x] Component pages show the applicable source and license.
- [x] Morphing Search preserves the beUI source link, Saurabh Chauhan copyright, and `licenses/beui-MIT.txt`; it is not labeled AIUI-original.
- [x] The package does not imply that third-party code was authored by AIUI.

## Package

- [x] Confirm `@aiuicomponents/components` availability and ownership on npm before publishing.
- [x] Define public exports and semver policy.
- [x] Build a package with ESM, CommonJS, and TypeScript declarations.
- [x] Verify peer dependencies and CSS behavior in a clean consumer app.
- [x] Build all 24 AIUI-original copy-paste implementations independently of the website.

## Website

- [x] Chinese and English content are both complete.
- [x] Every component has a working preview.
- [x] Copy feedback and install instructions are clear.
- [x] Desktop layouts have no horizontal overflow; mobile is outside the current product scope.
- [ ] Keyboard, focus, labels, and reduced-motion behavior are tested.
- [x] Source and license information is visible at component level.

## Release gate

No component is marked `AIUI Original` or published in the main package until its provenance and redistribution decision is complete.
