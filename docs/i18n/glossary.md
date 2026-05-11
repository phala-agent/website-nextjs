# Phala i18n Glossary

These terms should stay stable across all translation batches. Do not invent
new translations without product review.

| Source term | Rule |
| --- | --- |
| Phala | Keep as `Phala`. |
| Phala Cloud | Keep as `Phala Cloud`. |
| dstack | Keep lowercase `dstack`. |
| TEE | Keep `TEE`; expand only when the surrounding page needs explanation. |
| CVM | Keep `CVM`; translate the surrounding explanation, not the acronym. |
| GPU TEE | Keep `GPU TEE`. |
| Confidential VM | Keep product name unless locale-specific review approves a translation. |
| Confidential AI Models | Keep product name unless locale-specific review approves a translation. |
| attestation | Translate consistently as the locale's technical term for remote attestation. |
| proof | Translate as cryptographic/verifiable evidence, not generic confidence. |
| private inference | Translate as private model inference, not anonymous inference. |
| verifiable compute | Translate as execution that can be independently verified. |

## Translation Rules

- Product names are not translated in the first pass.
- Preserve placeholders such as `{email}` exactly.
- Preserve URLs, model names, chip names, and command snippets exactly.
- Prefer short UI labels over literal full-sentence translations.
- For CJK locales, keep technical acronyms visible where engineers expect them.
