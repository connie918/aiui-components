# AIUI Components — Design Brief

## 1. Brand direction

The visual identity will be redesigned for AIUI Components. RESONA is not the brand source for the public site.

The design should feel like a serious developer tool and a useful visual reference library: calm, precise, experimental where appropriate, and readable enough for long documentation pages.

## 2. Design requirements

- Independent AIUI wordmark and brand language.
- Bilingual typography that works for Chinese and English.
- Clear distinction between preview, documentation, installation, and source actions.
- Strong code readability without turning the whole site into an IDE.
- Interactive previews must remain usable at the supported desktop widths.
- Motion should explain state changes and remain calm when reduced motion is enabled.
- Component source, license, and provenance should be visible without overwhelming the preview.

## 3. Visual system to define

- Logo and wordmark
- Primary and secondary typefaces
- Light and dark themes
- Neutral and accent color tokens
- Surface, border, focus, success, warning, and error tokens
- Spacing and radius scale
- Code block treatment
- Preview canvas treatment
- Desktop layout constraints and overflow behavior
- Reduced-motion behavior

## 4. Suggested first visual route

Use the current compact dark documentation shell as the active layout baseline. Keep the wordmark, bilingual navigation, accent, copy controls, source presentation, and all component demos under the AIUI Components brand. Do not introduce RESONA or third-party component branding.

## 5. Component page hierarchy

```text
Component title
Short bilingual description
Interactive preview
Primary actions: Install / Copy full component
Usage and API
States and accessibility
Dependencies
Source and license
Related components
```

## 6. Design acceptance criteria

- A visitor can understand the component before reading its code.
- The primary preview state is visible without horizontal overflow.
- Copy and install actions have clear feedback.
- English and Chinese content do not cause layout collapse.
- External provenance is not hidden in a footer or legal page only.
