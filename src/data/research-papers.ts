// Phala research papers. Each entry mirrors an arXiv submission; PDFs are
// mirrored locally under /public/research/papers/<arxivId>.pdf so they can be
// embedded same-origin (arXiv sets framing headers that block iframes).

export interface ResearchPaper {
  /** URL slug under /research/<slug>. */
  slug: string
  /** arXiv identifier, e.g. "2509.11555". Drives links + local PDF path. */
  arxivId: string
  title: string
  authors: string[]
  /** ISO date of first submission. */
  date: string
  /** Human venue / status line, e.g. "arXiv preprint". */
  venue: string
  category: ResearchCategory
  /** One-line takeaway shown on cards. */
  summary: string
  /** Full abstract shown on the detail page. */
  abstract: string
  /** Short factual highlights (headline numbers, contributions). */
  highlights: string[]
  /** Surface near the top of the grid + as the featured hero card. */
  featured?: boolean
}

export type ResearchCategory =
  | 'GPU Confidential Computing'
  | 'TEE Infrastructure'
  | 'AI Safety & Evaluation'
  | 'Verifiable Systems'

export const researchCategories: ResearchCategory[] = [
  'GPU Confidential Computing',
  'TEE Infrastructure',
  'AI Safety & Evaluation',
  'Verifiable Systems',
]

export const researchPapers: ResearchPaper[] = [
  {
    slug: 'serialized-bridge-blackwell-gpu-cc',
    arxivId: '2606.23969',
    title:
      'The Serialized Bridge: Understanding and Recovering LLM Serving Performance under Blackwell GPU Confidential Computing',
    authors: ['Hang Yin', 'Kevin Wang'],
    date: '2026-06-22',
    venue: 'arXiv preprint',
    category: 'GPU Confidential Computing',
    summary:
      'Locates the CVM–GPU bridge — not GPU compute — as the real cost of confidential LLM serving, and recovers up to 92% of lost throughput.',
    abstract:
      'GPU Confidential Computing preserves local GPU performance, yet LLM serving under Intel TDX plus GPU-CC suffers significant throughput losses (13–27%) and doubled KV-cache restore latency. We identify the confidential VM–GPU bridge — not GPU computation — as the primary bottleneck. GPU-CC turns host–device data movement into a serialized, high-setup-cost channel where secure copies cannot leverage CUDA-stream concurrency, asynchronous transfers block at runtime boundaries, and small crossings pay a fixed overhead. In vLLM dense decode, degradation stems from 44×-slower small allocation and copy operations. A scheduling flag recovers 57% of lost performance, and a worker-thread drain approach recovers up to 92% under high concurrency. The same bridge model explains KV-cache restoration penalties and model-loading slowdowns.',
    highlights: [
      'Identifies the CVM–GPU "serialized bridge" as the dominant overhead',
      'Throughput loss reduced from 13–27% down to single digits',
      'Worker-thread drain recovers up to 92% of lost performance',
    ],
    featured: true,
  },
  {
    slug: 'dstack-capsule-pod-attestation',
    arxivId: '2606.03323',
    title:
      'Implementing Kubernetes Pod-Level Remote Attestation for Confidential Workloads on dstack',
    authors: [
      'Yang Yang',
      'Kevin Wang',
      'Yuanhai Luo',
      'Hang Yin',
      'Jie Cai',
      'Shunfan Zhou',
      'Wenfeng Wang',
    ],
    date: '2026-06-02',
    venue: 'arXiv preprint',
    category: 'TEE Infrastructure',
    summary:
      'dstack-capsule lets multiple Kubernetes Pods share one Confidential VM while each keeps independent, hardware-backed proof of identity.',
    abstract:
      'Cloud LLM services and confidential workloads need strong, verifiable isolation. Existing solutions such as Confidential Containers enforce a one-Pod-per-VM model with significant resource cost and incomplete container-level verification. We propose dstack-capsule, enabling Pod-level remote attestation on Intel TDX by allowing multiple Pods to share a single Confidential VM while each retains independent, hardware-backed proof of identity. The system uses a two-layer architecture: static platform measurements frozen via a privilege fuse, and dynamic Pod identities embedded in hardware-signed quotes. Contributions include a Pod-level attestation protocol, the privilege-fuse mechanism, a multi-layer sandbox spanning storage through network isolation, and an open-source implementation on Kubernetes 1.32, Intel TDX, and Sysbox — achieving pod-granularity verification without per-VM resource overhead.',
    highlights: [
      'Multiple Pods per Confidential VM, each independently attestable',
      'Privilege-fuse freezes platform measurements at boot',
      'Open-source on Kubernetes 1.32 + Intel TDX + Sysbox',
    ],
  },
  {
    slug: 'legalcitebench',
    arxivId: '2605.10186',
    title:
      'LegalCiteBench: Evaluating Citation Reliability in Legal Language Models',
    authors: ['Sijia Chen', 'Hang Yin', 'Shunfan Zhou'],
    date: '2026-05-11',
    venue: 'arXiv preprint',
    category: 'AI Safety & Evaluation',
    summary:
      'A 24,000-instance benchmark showing even the strongest LLMs score below 7/100 on closed-book legal citation recovery.',
    abstract:
      'Legal AI systems tend to generate plausible-sounding but fabricated case citations. We introduce LegalCiteBench, roughly 24,000 evaluation instances derived from 1,000 authentic U.S. judicial opinions, spanning five citation-focused tasks: retrieval, completion, error detection, case matching, and verification. Exact citation recovery remains highly challenging in this closed-book setting: even the strongest models score below 7/100 on citation retrieval and completion, and over 94% of 20 evaluated models show high misleading-answer rates on retrieval-heavy tasks. Model scale and legal pretraining offer minimal improvement, while uncertainty prompts reduce — but do not eliminate — confident hallucination of legal authorities.',
    highlights: [
      '~24,000 instances from 1,000 real U.S. judicial opinions',
      'Strongest models score below 7/100 on citation retrieval',
      '94%+ of 20 models show high misleading-answer rates',
    ],
  },
  {
    slug: 'pass-provenanced-access-wallets',
    arxivId: '2604.22602',
    title:
      'PASS: A Provenanced Access Subaccount System for Blockchain Wallets',
    authors: ['Jay Yu', 'Shunfan Zhou', 'Hang Yin', 'Brian Seong'],
    date: '2026-04-24',
    venue: 'arXiv preprint',
    category: 'Verifiable Systems',
    summary:
      'Moves beyond private-key wallet ownership: multiple parties coordinate asset access with provenance-based controls, formally proven in Lean 4.',
    abstract:
      'PASS moves away from traditional private-key-based wallet ownership, enabling multiple parties to coordinate asset access while preserving privacy through provenance-based controls. An Inbox–Outbox mechanism creates verifiable transaction lineage while keeping internal transfers private. We formalize the design in Lean 4 and prove key security properties — transfer privacy, asset accessibility, and provenance integrity. Prototypes on AWS Nitro Enclaves and Intel TDX integrate WalletConnect compatibility and demonstrate efficient throughput. The work targets AI agent wallets, organizational custody, and enterprise payroll by balancing strict self-custody with flexible shared access.',
    highlights: [
      'Inbox–Outbox model gives verifiable, private transaction lineage',
      'Security properties machine-checked in Lean 4',
      'Prototyped on AWS Nitro Enclaves and Intel TDX',
    ],
  },
  {
    slug: 'persistent-bittorrent-trackers',
    arxivId: '2511.17260',
    title: 'Persistent BitTorrent Trackers',
    authors: [
      'François-Xavier Wicht',
      'Zhengwei Tong',
      'Shunfan Zhou',
      'Hang Yin',
      'Aviv Yaish',
    ],
    date: '2025-11-21',
    venue: 'arXiv preprint',
    category: 'Verifiable Systems',
    summary:
      'Decentralizes private BitTorrent trackers with on-chain reputation and cryptographic attestations — under 5% end-to-end overhead.',
    abstract:
      'Private BitTorrent trackers rely on centralized servers and self-reported statistics. We propose a decentralized alternative that stores reputation in smart contracts and uses cryptographic attestations: peers sign receipts for received pieces, and the tracker aggregates them via BLS signatures to update reputation. When trackers become unavailable, peers fall back to an authenticated distributed hash table, with stored reputation serving as public-key infrastructure. The design enables portable reputation across tracker failures and adds privacy protections — ephemeral session keys, zero-knowledge membership proofs, and homomorphic commitments for confidential reputation. Transfer receipts add less than 5% end-to-end overhead at typical piece sizes; a hybrid ECDSA + BLS scheme cuts client-side signing cost by an order of magnitude versus BLS alone.',
    highlights: [
      'On-chain reputation survives tracker failure (portable PKI)',
      'Hybrid ECDSA + BLS cuts signing cost ~10×',
      'Under 5% end-to-end transfer overhead',
    ],
  },
  {
    slug: 'dstack-zero-trust-confidential-containers',
    arxivId: '2509.11555',
    title: 'Dstack: A Zero Trust Framework for Confidential Containers',
    authors: ['Shunfan Zhou', 'Kevin Wang', 'Hang Yin'],
    date: '2025-09-15',
    venue: 'arXiv preprint',
    category: 'TEE Infrastructure',
    summary:
      'A zero-trust framework giving TEE workloads portability across hardware, decentralized code governance, and verifiable identity — no central authority.',
    abstract:
      'Web3 applications need secure execution that preserves confidentiality and integrity without centralized trust. We introduce dstack, built on Trusted Execution Environment technology while addressing limitations in security reliability, censorship resistance, and vendor independence. Three innovations make it work: portable containers that migrate workloads across diverse TEE systems, decentralized code governance via smart contracts, and verifiable identity management without a central authority. The implementation combines three components — dstack-OS, dstack-KMS, and dstack-Gateway — uniting the performance of VM-level TEE solutions with the trustless guarantees Web3 applications require.',
    highlights: [
      'Portable containers migrate across heterogeneous TEEs',
      'Smart-contract code governance, no central authority',
      'dstack-OS, dstack-KMS, and dstack-Gateway components',
    ],
  },
  {
    slug: 'confidential-computing-hopper-benchmark',
    arxivId: '2409.03992',
    title:
      'Confidential Computing on NVIDIA Hopper GPUs: A Performance Benchmark Study',
    authors: [
      'Jianwei Zhu',
      'Hang Yin',
      'Peng Deng',
      'Aline Almeida',
      'Shunfan Zhou',
    ],
    date: '2024-09-06',
    venue: 'arXiv preprint',
    category: 'GPU Confidential Computing',
    summary:
      'Benchmarks TEE overhead on NVIDIA Hopper GPUs: under 7% for typical LLM inference, near-zero for large models and long sequences.',
    abstract:
      'We evaluate how enabling Trusted Execution Environments on NVIDIA Hopper GPUs affects performance during large language model inference. Benchmarking overhead across multiple LLMs and token lengths, we emphasize CPU–GPU data transfer over PCIe as the key constraint. Computational overhead within the GPU itself remains minimal; data transfer is the primary performance penalty. For typical LLM queries, overhead stays under 7%, and larger models with longer sequences show nearly negligible overhead — establishing that confidential GPU inference is practical at production scale.',
    highlights: [
      'Under 7% overhead for typical LLM inference',
      'Near-negligible overhead for large models / long sequences',
      'PCIe data transfer — not GPU compute — is the bottleneck',
    ],
  },
]

export function getPaperBySlug(slug: string): ResearchPaper | undefined {
  return researchPapers.find((p) => p.slug === slug)
}

/** Local same-origin PDF path for embedding. */
export function paperPdfPath(paper: ResearchPaper): string {
  return `/research/papers/${paper.arxivId}.pdf`
}

/** First-page cover thumbnail rendered from the PDF. */
export function paperCoverPath(paper: ResearchPaper): string {
  return `/research/covers/${paper.arxivId}.png`
}

/** Canonical arXiv abstract page. */
export function paperArxivUrl(paper: ResearchPaper): string {
  return `https://arxiv.org/abs/${paper.arxivId}`
}
