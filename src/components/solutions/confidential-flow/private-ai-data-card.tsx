import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'private-ai-data',
  label: 'Private AI Data',
  title: 'Compute-to-Data on dstack',
  subtitle:
    'Sealed data stays at source · the model travels · multi-owner approval gates every key release',
  accentColor: 'phalaBlue',
  steps: [
    {
      id: 'seal-at-source',
      title: 'Sealing at Source',
      titleUnprotected: 'Ship Data to a Central Pipeline',
      description:
        'Each owner runs a local sealing CLI: HKDF(kms_root_pubkey, analysis_app_id, analysis_compose_hash, owner_id). Encrypts the dataset, publishes ciphertext. Owners never ship plaintext or keys. Change the recipe → key no longer matches.',
      descriptionUnprotected:
        'Owners ship raw datasets to a central pipeline. The operator becomes the new trusted party.',
      withConfidentialAI:
        'Stolen ciphertext is useless. The wrap key only re-derives inside an attested CVM whose compose-hash matches.',
      withoutConfidentialAI:
        'Centralization concentrates risk: one operator breach exposes every contributor.',
      activeEdges: ['e-dsA-cvm', 'e-dsB-cvm'],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-client'],
    },
    {
      id: 'compute-to-data',
      title: 'Compute Travels, Data Stays',
      titleUnprotected: 'Data Travels to the Compute',
      description:
        'Analyst publishes the Analysis CVM: model + query + aggregation, all in one docker-compose. The compose constrains output type (e.g., DP-aggregate only). compose-hash is the contract. Image is small and reviewable; data is large and sensitive.',
      descriptionUnprotected:
        'Analyst pulls each dataset locally. Every owner must trust the analyst’s entire stack.',
      withConfidentialAI:
        'Analyst publishes a build, not a data request. Owners review the build, not the person.',
      withoutConfidentialAI:
        'Once data is centralized, you trust the analyst’s infrastructure indefinitely.',
      activeEdges: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-kms'],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-client'],
    },
    {
      id: 'multi-owner-coapproval',
      title: 'Multi-Owner Co-Approval On-Chain',
      titleUnprotected: 'Bilateral DPAs and Email Threads',
      description:
        'Owners review the public compose, then approve on-chain. Today: DstackApp owner is a multi-sig wallet with each data owner as a signer; the compose-hash is added to DstackApp.sol only after the threshold is reached. (Native k-of-n quorum is roadmap.)',
      descriptionUnprotected:
        'Multi-party sharing lives in DPAs and Confluence. No machine-checkable gate on cross-silo joins.',
      withConfidentialAI:
        'Any single owner can withhold or revoke their multi-sig signature to halt the run — no coordination needed.',
      withoutConfidentialAI:
        'Cross-silo joins live or die by the central operator’s posture.',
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
        'Analysis CVM boots; combined CPU + GPU TDX quote. Calls GetAppKey per dataset over RA-TLS. KMS verifies the quote, checks DstackApp.sol for every required owner’s approval, then re-derives each per-dataset key. Joins, embeddings, model passes — all in TDX + GPU encrypted memory.',
      descriptionUnprotected:
        'Centralized warehouse joins datasets in plaintext. A memory dump captures every contributor’s rows at once.',
      withConfidentialAI:
        'The join exists in plaintext only on the CPU/GPU die — even a privileged host operator cannot observe it.',
      withoutConfidentialAI:
        'The merged corpus is the most sensitive artifact and the most exposed.',
      activeEdges: [
        'e-dsA-cvm',
        'e-dsB-cvm',
        'e-cvm-kms',
        'e-kms-policy',
        'e-cvm-client',
      ],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-client'],
    },
    {
      id: 'signed-aggregate-revoke',
      title: 'Signed Aggregate + Real-Time Revocation',
      titleUnprotected: 'Untraceable Output',
      description:
        'Only the contract-allowed output leaves the CVM — aggregate, embedding, DP statistic, or signed label. Signed via Sign RPC with the per-app key; signature chains to Intel’s TDX root + on-chain approvals. Any owner can withdraw their multi-sig signature on-chain to halt all subsequent compute — instantly, globally.',
      descriptionUnprotected:
        'Outputs return with no provenance. Owners can’t verify what code actually ran or what was retained.',
      withConfidentialAI:
        'The signed output IS the audit trail. Owners verify what ran on what data — without trusting Phala or the operator.',
      withoutConfidentialAI:
        'A misbehaving pipeline can silently retain raw data and alter the reported aggregate.',
      activeEdges: [
        'e-dsA-cvm',
        'e-dsB-cvm',
        'e-cvm-kms',
        'e-kms-policy',
        'e-cvm-client',
        'e-dsA-revoke',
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
          x: 20,
          y: 50,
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
          x: 20,
          y: 360,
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
          x: 260,
          y: 200,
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
          x: 720,
          y: 200,
          data: {
            label: 'Analyst',
            activeRequests: 1,
            verifier: true,
          },
        },
        {
          id: 'kms',
          type: 'kms',
          x: 500,
          y: 20,
          data: {
            attestedCount: 1,
            keysDistributed: 2,
            label: 'dstack-kms',
          },
        },
        {
          id: 'policy',
          type: 'policyContract',
          x: 500,
          y: 400,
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
          color: '#8b9fe0',
        },
        {
          id: 'e-dsB-cvm',
          source: 'ds-b',
          target: 'cvm-1',
          color: '#8b9fe0',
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
          targetHandle: 'receipt-in',
        },
        {
          id: 'e-dsA-revoke',
          source: 'ds-a',
          target: 'policy',
          color: '#dc2626',
          dashed: true,
        },
      ],
    },
    unprotected: {
      nodes: [
        {
          id: 'ds-a',
          type: 'dataSource',
          x: 20,
          y: 50,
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
          x: 20,
          y: 360,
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
          y: 200,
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
          x: 720,
          y: 200,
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
          color: '#8b9fe0',
        },
        {
          id: 'e-dsB-cvm',
          source: 'ds-b',
          target: 'cvm-1',
          color: '#8b9fe0',
        },
        {
          id: 'e-cvm-client',
          source: 'cvm-1',
          target: 'client',
          color: '#8b9fe0',
        },
      ],
    },
  },
}

export default function PrivateAIDataCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
