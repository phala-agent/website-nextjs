# dstack V3 Refactor Plan

Created: 2026-05-02

## Persistence Rule

This document is the durable source of truth for the `/dstack` refactor. Do not replace it with a compact summary during conversation compaction. Keep the full checklist, acceptance criteria, screenshots, and completed notes in this file.

## Work Rule

Work one item at a time:

1. Implement the smallest coherent fix for the current item.
2. Run typecheck.
3. Capture a screenshot of the affected page area.
4. Inspect the screenshot.
5. Update this document with the result and screenshot path.
6. Only then move to the next item.

## Design Direction

- Design tokens must align with the new landing page, Confidential VM, Confidential AI Models, and the Exa-inspired system:
  - off-white surfaces,
  - occasional black technical panels,
  - Phala green as proof/action highlight,
  - large editorial heading only where appropriate,
  - smaller non-hero section titles,
  - sharp boxes and low-radius controls,
  - product artifacts instead of decorative visuals.
- dstack page should explain an open-source TEE developer stack, not generic security marketing.
- Visuals should be useful product artifacts: dstack cloud dashboard, architecture diagram, trust/audit proof surface, comparison matrix.

## Current Checklist

### 1. Hero

Status: completed

Requested changes:
- Replace `Phala Cloud` with `dstack Cloud` inside the mockup.
- Use a mockup based on `/Users/marvin/Downloads/phala cloud mockup/Phala Cloud Professional.html`.
- Mockup box should be rectangular and wider, not square.
- Give more width to the right-side mockup and less width to the left text column.
- Zoom out the entire mockup so it feels like a mini dashboard: fewer oversized labels/buttons, but still clear.
- Keep title closer to page top and main title smaller.
- Use a real or credible Linux Foundation logo treatment from existing assets/codebase where available.

Acceptance:
- Hero reads as a dstack product page, not Phala Cloud generic.
- Dashboard feels rich but not crowded.
- Right visual has a clear landscape rectangle ratio.
- Left column does not dominate the hero.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-dstack-hero-check-4.png`
- Notes: Replaced the hero visual with a wider dstack Cloud mini-dashboard based on the Phala Cloud Professional mockup direction, reduced left-column dominance, kept title closer to the top, and tightened the logo rail so all partner marks fit.

### 2. Architecture

Status: completed

Requested changes:
- Mermaid-derived diagram must be fully clear.
- Use light background.
- Diagram should adapt to the box size and ratio.
- Each key concept has a clear box, including `dstack-gateway`, `dstack-vmm`, `dstack-kms`, `dstack-guest-agent`, app CVM, KMS CVM, gateway CVM, blockchain/policy.
- Do not hide details from `dstack_overview.mmd`.
- Components must not render out of the visual box.
- Use a looping highlight: component highlights to the next by default, and the explanation card highlights at the same time.
- Art direction reference: desktop `Screenshot 2026-05-02 at 5.07.43 PM`.

Acceptance:
- All boxes and arrows fit inside the bordered diagram.
- All labels remain readable at desktop width.
- Highlight motion makes the flow easier to understand without becoming noisy.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-dstack-architecture-check-1.png`
- Notes: Tightened the SVG viewport/aspect ratio so the Mermaid-derived architecture uses the diagram box more effectively and keeps the visible components, labels, arrows, and source note inside the bordered visual.

### 3. Why Dstack

Status: completed

Requested changes:
- Rename section from `Each benefit needs a proof surface` to `Why Dstack`.
- Less width for title and description.
- More width for mockups.
- Mockup boxes should be landscape rectangles.
- Merge benefits with clear visual explanations.

Reference content:
- Zero Friction Onboarding:
  - Docker Compose native.
  - Encrypted by default.
- Hardware-Rooted Security:
  - Private by hardware using Intel TDX.
  - Reproducible OS.
  - Workload identity.
  - Confidential GPUs.
- Trustless Operations:
  - Isolated keys.
  - Code governance.
- Differentiation:
  - Full-stack framework vs hardware primitives.
  - Docker-native vs SGX-style code porting.
  - GPU TEE support.
  - Built-in KMS and attestation.
  - Open source with no vendor lock-in.

Acceptance:
- Section title is concise.
- Each benefit has a meaningful visual artifact.
- Layout gives mockups more room than copy.
- Copy is grounded in dstack product value.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-dstack-why-dstack-check-2.png`
- Notes: Renamed the section to `Why Dstack`, replaced the old marketing copy with dstack-specific value pillars, and changed the layout so every visual artifact consistently receives the wider landscape column.

### 4. Comparison

Status: completed

Requested content:

| Approach | Docker native | GPU TEE | Key management | Attestation tooling | Open source |
|----------|:-------------:|:-------:|:--------------:|:-------------------:|:-----------:|
| **dstack** | ✓ | ✓ | ✓ | ✓ | ✓ |
| AWS Nitro Enclaves | - | - | Manual | Manual | - |
| Azure Confidential VMs | - | Preview | Manual | Manual | - |
| GCP Confidential Computing | - | - | Manual | Manual | - |

Supporting copy:
Cloud providers give you the hardware primitive. dstack gives you the full stack: reproducible OS images, automatic attestation, per-app key derivation, TLS certificates, and smart contract governance. No vendor lock-in.

Acceptance:
- Comparison uses the same dstack/Exa design tokens.
- Table is readable and not a generic markdown table.
- dstack row is clearly highlighted.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-dstack-comparison-check-1.png`
- Notes: Added a designed black-band comparison matrix after `Why Dstack`, highlighted dstack as the full open-source stack, and represented cloud providers as hardware primitives/manual tooling rather than complete TEE developer frameworks.

## Follow-Up Fix Pass

Date: 2026-05-02

Requested changes:
- Remove `474 GitHub stars.` from the hero subtitle.
- Fix remaining architecture overflow, especially the `External Users` node content (`browser`, `API client`, `agent`).
- Increase architecture line/text contrast for the green and blue/purple proof paths.
- Speed up the architecture highlight loop.
- Remove the small `dstack` eyebrow above `Why Dstack`.
- Alternate Why Dstack row composition: `01` copy left, `02` copy right, `03` copy left, etc., while keeping the mockup side wider.
- Replace the `Keys and upgrades follow policy` agent mockup with a policy lifecycle diagram based on the supplied Mermaid.
- Reduce GPU marketplace price/card visual scale.
- Rename the audit row away from `Own the cloud layer, not just the VM primitive.` so it matches the audit report visual.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-dstack-fixes-check-1.png`
- Notes: Hero subtitle no longer shows star count. Architecture node text stays inside its box, path colors are darker, and highlight timing is faster. Why Dstack no longer has the small eyebrow, rows alternate by side, the policy lifecycle visual replaces the agent mockup, GPU price typography is smaller, and the audit row now reads `Open code, visible audit trail.`

## Architecture Header Cleanup

Date: 2026-05-02

Requested changes:
- Remove the small `Architecture` eyebrow above the section title.
- Remove the duplicate right-side architecture paragraph.
- Keep the runtime-path explanation only inside the colorful guarantee strip.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-dstack-architecture-header-check-1.png`
- Notes: The architecture section now opens with only `Architecture guarantees`; the intro copy lives in the first strip block, followed by the three colored guarantee blocks: `Code Integrity`, `Data Confidentiality`, and `Workload Identity`.

Follow-up:
- Changed the architecture header into a single-line strip: the left block contains `Architecture guarantees` plus the runtime-path sentence, and the right side contains the three guarantee boxes.
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-dstack-architecture-one-line-check-1.png`

## Source Notes

Key dstack components:
- `dstack-vmm`: Virtual Machine Manager running on bare-metal TDX hosts.
- `dstack-kms`: Key Management System for cryptographic key provisioning.
- `dstack-gateway`: Reverse proxy for zero-trust network access.
- `dstack-guest-agent`: Service inside each CVM exposing TEE APIs.

Architecture source:
- `/Users/marvin/Downloads/dstack_overview.mmd`

Mockup source:
- `/Users/marvin/Downloads/phala cloud mockup/Phala Cloud Professional.html`
- `/Users/marvin/Downloads/phala cloud mockup/mockups/`
