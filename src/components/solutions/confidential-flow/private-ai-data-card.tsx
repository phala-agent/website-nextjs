import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'private-ai-data',
  label: 'Private AI Data',
  title: 'Compute-to-Data on dstack',
  subtitle:
    'Sealed data stays at source · the model travels · multi-owner approval gates every key release',
  accentColor: 'cyan',
  steps: [
    {
      id: 'seal-at-source',
      title: 'Sealing at Source',
      titleUnprotected: 'Ship Data to a Central Pipeline',
      description:
        'Each owner runs a local sealing CLI and derives the wrap key: HKDF(kms_root_pubkey, analysis_app_id, analysis_compose_hash, owner_id). Encrypts the dataset, publishes ciphertext + dataset_hash. Owners never ship plaintext, never ship a key. The wrap key targets a specific future analysis recipe — change the recipe and the key no longer matches.',
      descriptionUnprotected:
        'Owners ship raw datasets to a central analytics pipeline. The pipeline operator becomes the new trusted party, with full access to every contributor’s rows. Privacy regulations (GDPR, HIPAA, banking secrecy) make this approach legally fraught even when technically possible.',
      withConfidentialAI:
        'Sealing is owner-side and recipe-bound. Stolen ciphertext is useless because the wrap key only re-derives inside an attested CVM whose compose-hash matches what each owner sealed against.',
      withoutConfidentialAI:
        'Centralization concentrates risk: one breach of the pipeline operator exposes every contributor at once.',
      activeEdges: ['e-dsA-cvm', 'e-dsB-cvm'],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm'],
    },
    {
      id: 'compute-to-data',
      title: 'Compute Travels, Data Stays',
      titleUnprotected: 'Data Travels to the Compute',
      description:
        'The analyst publishes the Analysis CVM: model + query + aggregation logic, all baked into a single docker-compose. The compose itself constrains output type — for example, only DP-aggregate metrics, never row-level data. compose-hash is the contract. The image is small and reviewable; the data is large and sensitive. Inverting the data flow is the win.',
      descriptionUnprotected:
        'The analyst pulls each dataset into their own environment. Every owner must trust the analyst’s storage, network, and operators. There is no cryptographic constraint on what the analyst’s code does once data is local.',
      withConfidentialAI:
        'The analyst publishes a build, not a data request. Owners review the build itself — what model, what queries, what output shape. Their approval attaches to the build, not to a person.',
      withoutConfidentialAI:
        'Once data is centralized, you’re trusting the analyst’s entire infrastructure indefinitely. There is no machine-checkable constraint on subsequent re-use.',
      activeEdges: ['e-dsA-cvm', 'e-dsB-cvm'],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-client'],
    },
    {
      id: 'multi-owner-coapproval',
      title: 'Multi-Owner Co-Approval On-Chain',
      titleUnprotected: 'Bilateral DPAs and Email Threads',
      description:
        'Each owner reviews the analyst’s compose (publicly readable), then approves on-chain. Today this is implemented by setting the DstackApp owner to a multi-sig wallet with each data owner as a signer; the analyst’s compose-hash gets added to DstackApp.sol only after the multi-sig threshold is reached. Native k-of-n quorum primitives at the DstackApp.sol level are on the dstack roadmap. Either way: the compute cannot start until all required owners have approved this exact compose-hash.',
      descriptionUnprotected:
        'Multi-party data sharing relies on bilateral data-processing agreements, role bindings, and operational trust. Governance lives in Confluence. There is no machine-checkable, jointly-controlled gate on cross-silo joins.',
      withConfidentialAI:
        'Co-approval is on-chain and machine-checkable. Any single owner can withhold or revoke their multi-sig signature to halt or kill an in-progress run, without coordinating with the others or with the operator.',
      withoutConfidentialAI:
        'Pre-approved cross-silo joins live or die by the central pipeline operator’s posture. Revocation is a phone call.',
      activeEdges: [
        'e-dsA-cvm',
        'e-dsB-cvm',
        'e-cvm-kms',
        'e-kms-policy',
      ],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-client'],
    },
    {
      id: 'authz-gated-unwrap',
      title: 'Authz-Gated Unwrap → Sealed Computation',
      titleUnprotected: 'Plaintext Join in a Standard Pipeline',
      description:
        'The Analysis CVM boots and the dstack-guest-agent generates a TDX quote (with H100/H200/Blackwell contributing the GPU half — combined CPU + GPU quote). It calls GetAppKey per dataset over RA-TLS. dstack-kms verifies the quote, queries DstackApp.sol — is every required owner’s approval present for this exact compose-hash? Only if yes does KMS re-derive each owner’s per-dataset wrap key. Joins, embeddings, model passes, and aggregation all happen inside TDX-encrypted CPU memory and GPU-encrypted memory.',
      descriptionUnprotected:
        'In a centralized warehouse, datasets are decrypted in standard memory and joined in plaintext. Hypervisor, host OS, and any operator with sufficient access can read the merged corpus. A memory dump captures every contributor’s rows at once.',
      withConfidentialAI:
        'TDX + Confidential GPU mean the join exists in plaintext only on the CPU/GPU die. Even a privileged host operator cannot observe the merged dataset.',
      withoutConfidentialAI:
        'Standard VMs offer no memory protection. The merged corpus is the most sensitive artifact in the pipeline; in a standard pipeline it is also the most exposed.',
      activeEdges: [
        'e-dsA-cvm',
        'e-dsB-cvm',
        'e-cvm-kms',
        'e-kms-policy',
      ],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-client'],
    },
    {
      id: 'signed-aggregate-revoke',
      title: 'Signed Aggregate + Real-Time Revocation',
      titleUnprotected: 'Untraceable Output',
      description:
        'Only the contract-allowed output leaves the CVM — an aggregate, an embedding, a DP statistic, a signed label. The output is signed via dstack-guest-agent’s Sign RPC with the per-app key derived from (app_id, compose_hash); the signature chains to Intel’s TDX root + the on-chain approvals. Each owner gets cryptographic proof: their data was used only in the approved compose, with the approved aggregation, and no row left the boundary. Any owner can withdraw their multi-sig signature on-chain to halt all subsequent compute — instantly, globally, with no operator coordination.',
      descriptionUnprotected:
        'Outputs return over standard channels with no provenance. Owners cannot verify that only the agreed aggregate was emitted, that only the agreed code ran, or that no copies were retained downstream.',
      withConfidentialAI:
        'The signed output IS the audit trail. Regulators and contributing owners verify exactly what code ran on what data, and that nothing else left the boundary — without trusting Phala, the analyst, or the operator.',
      withoutConfidentialAI:
        'A misbehaving pipeline can silently retain raw data, exfiltrate it later, or alter the reported aggregate. There is no way to prove otherwise after the fact.',
      activeEdges: [
        'e-dsA-cvm',
        'e-dsB-cvm',
        'e-cvm-kms',
        'e-kms-policy',
        'e-cvm-client',
      ],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-client'],
    },
  ],
  graph: {
    protected: {
      nodes: [
        {
          id: 'ds-a',
          type: 'dataSource',
          x: 30,
          y: 80,
          data: {
            label: 'Sealed · Hospital A',
            dataType: 'EHR Records',
            recordCount: '820k',
            tags: ['Sealed', 'HIPAA', 'owner-A'],
          },
        },
        {
          id: 'ds-b',
          type: 'dataSource',
          x: 30,
          y: 420,
          data: {
            label: 'Sealed · Hospital B',
            dataType: 'Imaging',
            recordCount: '410k',
            tags: ['Sealed', 'GDPR', 'owner-B'],
          },
        },
        {
          id: 'cvm-1',
          type: 'cvm',
          x: 320,
          y: 250,
          data: {
            id: 'cvm-1',
            label: 'Analysis CVM',
            status: 'processing',
            modelLoaded: 'Cohort Risk Model',
            telemetry: { cpu: 50, gpu: 70, mem: 65 },
            attestationVerified: true,
            computeBadge: 'TDX + H100',
          },
        },
        {
          id: 'client',
          type: 'client',
          x: 880,
          y: 250,
          data: {
            label: 'Analyst',
            activeRequests: 1,
            verifier: true,
          },
        },
        {
          id: 'kms',
          type: 'kms',
          x: 600,
          y: 30,
          data: {
            attestedCount: 1,
            keysDistributed: 2,
            label: 'dstack-kms',
          },
        },
        {
          id: 'policy',
          type: 'policyContract',
          x: 600,
          y: 470,
          data: {
            mode: 'multiSig',
            owners: [
              { name: 'Hospital A', approved: true },
              { name: 'Hospital B', approved: true },
            ],
          },
        },
      ],
      edges: [
        {
          id: 'e-dsA-cvm',
          source: 'ds-a',
          target: 'cvm-1',
          color: '#22d3ee',
        },
        {
          id: 'e-dsB-cvm',
          source: 'ds-b',
          target: 'cvm-1',
          color: '#22d3ee',
        },
        {
          id: 'e-cvm-kms',
          source: 'cvm-1',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'kms',
        },
        {
          id: 'e-kms-policy',
          source: 'kms',
          target: 'policy',
          color: '#fbbf24',
          sourceHandle: 'keys-out',
        },
        {
          id: 'e-cvm-client',
          source: 'cvm-1',
          target: 'client',
          color: '#fbbf24',
          sourceHandle: 'receipt-out',
        },
      ],
    },
    unprotected: {
      nodes: [
        {
          id: 'ds-a',
          type: 'dataSource',
          x: 30,
          y: 80,
          data: {
            label: 'Plaintext · Hospital A',
            dataType: 'EHR Records',
            recordCount: '820k',
            tags: ['Cleartext'],
          },
        },
        {
          id: 'ds-b',
          type: 'dataSource',
          x: 30,
          y: 420,
          data: {
            label: 'Plaintext · Hospital B',
            dataType: 'Imaging',
            recordCount: '410k',
            tags: ['Cleartext'],
          },
        },
        {
          id: 'cvm-1',
          type: 'cvm',
          x: 320,
          y: 250,
          data: {
            id: 'cvm-1',
            label: 'Central Pipeline',
            status: 'processing',
            modelLoaded: 'unattested',
            telemetry: { cpu: 50, gpu: 70, mem: 65 },
            attestationVerified: false,
            computeBadge: 'Standard VM',
          },
        },
        {
          id: 'client',
          type: 'client',
          x: 880,
          y: 250,
          data: {
            label: 'Analyst',
            activeRequests: 1,
            verifier: false,
          },
        },
      ],
      edges: [
        {
          id: 'e-dsA-cvm',
          source: 'ds-a',
          target: 'cvm-1',
          color: '#22d3ee',
        },
        {
          id: 'e-dsB-cvm',
          source: 'ds-b',
          target: 'cvm-1',
          color: '#22d3ee',
        },
        {
          id: 'e-cvm-client',
          source: 'cvm-1',
          target: 'client',
          color: '#22d3ee',
        },
      ],
    },
  },
}

export default function PrivateAIDataCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
