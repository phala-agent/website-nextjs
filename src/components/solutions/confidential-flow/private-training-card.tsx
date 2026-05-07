import { ConfidentialAICard, type DemoData } from './_shared'

// React Flow card for /solutions/private-training. Models a real TEE-GPU
// cluster (4× H200 nodes in a 2×2 mesh) running a phase-aware training
// pipeline (SFT / DPO / RLHF / PEFT / continued PT). Steps walk through:
//   1. Owners seal datasets + register compose-hash
//   2. Per-node TEE-GPU attestation across the cluster
//   3. Multi-sig co-approval gates KMS key release
//   4. Distributed training inside the attested cluster (NV-CSE encrypted
//      NVLink, gradients in confidential memory, FSDP / DDP shards)
//   5. Signed training manifest binds dataset hashes + compose-hash + model
//      checksum + phase + hyperparameters
const demo: DemoData = {
  id: 'private-training',
  label: 'Private Training',
  title: 'Sealed Training on a TEE-GPU Cluster',
  subtitle:
    'SFT · DPO · RLHF · PEFT · continued PT — encrypted gradients across attested H200 nodes, signed manifest out',
  accentColor: 'phalaBlue',
  steps: [
    {
      id: 'seal-and-register',
      title: 'Owners Seal Datasets · Compose-Hash Registered',
      titleUnprotected: 'Ship Data to a Multi-Tenant GPU Cluster',
      description:
        'Every data owner derives a wrap key locally: HKDF(kms_root_pubkey, training_app_id, training_compose_hash, owner_id), encrypts their shard, and publishes ciphertext. The training compose-hash pins the framework, training script, and hyperparameter file (TRL · Unsloth · HF Trainer). Approval is co-registered on-chain via a multi-sig that owns DstackApp.sol.',
      descriptionUnprotected:
        "Owners hand plaintext shards to a centralized GPU cluster. The operator (or any compromised node) can read every contributor's rows.",
      withConfidentialAI:
        'Owners only ever release ciphertext sealed against a future attested build they reviewed.',
      withoutConfidentialAI:
        'Centralized training = centralized blast radius. One operator breach gets everyone.',
      activeEdges: ['e-dsA-gpu0', 'e-dsB-gpu0', 'e-dsC-gpu0'],
      activeEdgesUnprotected: ['e-dsA-gpu0', 'e-dsB-gpu0', 'e-dsC-gpu0'],
    },
    {
      id: 'cluster-attestation',
      title: 'TEE-GPU Cluster Attestation (Per-Node TDX + H200)',
      titleUnprotected: 'Standard GPU Cluster Provisioned',
      description:
        'dstack-vmm boots 4× TEE-VMs across the cluster. Each dstack-guest-agent emits a combined CPU + GPU quote (TDX MRTD + RTMR0–3 + NVIDIA Confidential mode). compose-hash is identical across all ranks → cluster-wide build identity. NVLink between H200s runs NV-CSE encryption (per-link AES-GCM keys negotiated inside the TEEs).',
      descriptionUnprotected:
        'A standard multi-tenant cluster boots; the code that actually runs is self-reported by the provider. NVLink traffic crosses host memory in plaintext.',
      withConfidentialAI:
        'Every rank attests independently and they all chain to the same compose-hash. One bad node fails closed.',
      withoutConfidentialAI:
        '"We ran your training script" is unsigned. A modified rank leaves no trail.',
      activeEdges: [
        'e-dsA-gpu0',
        'e-dsB-gpu0',
        'e-dsC-gpu0',
        'e-gpu1-gpu0',
        'e-gpu2-gpu0',
        'e-gpu3-gpu0',
        'e-gpu0-kms',
      ],
      activeEdgesUnprotected: ['e-dsA-gpu0', 'e-dsB-gpu0', 'e-dsC-gpu0'],
    },
    {
      id: 'multi-sig-unwrap',
      title: 'Multi-Sig Co-Approval · KMS Per-Owner Key Release',
      titleUnprotected: 'Provider IAM Decrypts',
      description:
        'Each rank calls GetAppKey per dataset over RA-TLS. KMS verifies the per-rank quote, then queries DstackApp.sol: are all multi-sig approvers present for this compose-hash? Only on quorum does KMS re-derive the per-owner wrap keys. Any signer can withhold or revoke to halt the entire run mid-step.',
      descriptionUnprotected:
        'Provider IAM unwraps datasets. Multi-party governance lives in DPAs and email — no cryptographic gate.',
      withConfidentialAI:
        'Co-approval is on-chain and machine-checkable. Revoking is one transaction.',
      withoutConfidentialAI:
        "Cross-silo joins live or die by the operator's posture.",
      activeEdges: [
        'e-dsA-gpu0',
        'e-dsB-gpu0',
        'e-dsC-gpu0',
        'e-gpu1-gpu0',
        'e-gpu2-gpu0',
        'e-gpu3-gpu0',
        'e-gpu0-kms',
        'e-kms-policy',
      ],
      activeEdgesUnprotected: ['e-dsA-gpu0', 'e-dsB-gpu0', 'e-dsC-gpu0'],
    },
    {
      id: 'distributed-sealed-training',
      title: 'Distributed Sealed Training (SFT · DPO · LoRA · PT)',
      titleUnprotected: 'Standard FSDP Training in Plaintext Memory',
      description:
        'Forward / backward / optimizer step run in TDX-encrypted CPU memory + NVIDIA Confidential GPU memory on every rank. FSDP / DDP shards model weights across the 4 H200s; gradients exchanged over NV-CSE-encrypted NVLink and RA-TLS RDMA. Whatever phase you launched — TRL SFTTrainer, DPOTrainer, PEFT LoRA, or continued-PT loop — the loop code is unchanged.',
      descriptionUnprotected:
        'Standard FSDP. Gradients, activations, KV cache, and the dataset itself sit in hypervisor-readable memory and cross plaintext NVLink.',
      withConfidentialAI:
        'Gradient inversion is neutralized. Plaintext weights only exist on the die.',
      withoutConfidentialAI:
        'A memory dump during training reconstructs the training set.',
      activeEdges: [
        'e-dsA-gpu0',
        'e-dsB-gpu0',
        'e-dsC-gpu0',
        'e-gpu1-gpu0',
        'e-gpu2-gpu0',
        'e-gpu3-gpu0',
        'e-gpu0-kms',
        'e-kms-policy',
        'e-gpu0-gpu1',
        'e-gpu1-gpu3',
        'e-gpu2-gpu3',
        'e-gpu0-gpu2',
      ],
      activeEdgesUnprotected: ['e-dsA-gpu0', 'e-dsB-gpu0', 'e-dsC-gpu0'],
    },
    {
      id: 'signed-training-manifest',
      title: 'Signed Training Manifest = Audit Artifact',
      titleUnprotected: 'Mutable Logs, Untrusted Checkpoint',
      description:
        'On run completion, rank-0 calls dstack-guest-agent\'s Sign-RPC to emit a Training Manifest: { phase: "SFT" | "DPO" | "RLHF" | "LoRA" | "QLoRA" | "PT", dataset_hashes[], compose_hash, hyperparams, model_checksum, ts }. Signature chains to Intel\'s TDX root + on-chain DstackApp.sol entry. Verify offline — Phala is not in the trust path.',
      descriptionUnprotected:
        '"Trust us, we trained the right model." Try giving that to an auditor.',
      withConfidentialAI:
        'The manifest, not the model file, is the regulatory artifact.',
      withoutConfidentialAI:
        'Mutable CSV logs. No cryptographic binding between code, data, and weights.',
      activeEdges: [
        'e-dsA-gpu0',
        'e-dsB-gpu0',
        'e-dsC-gpu0',
        'e-gpu1-gpu0',
        'e-gpu2-gpu0',
        'e-gpu3-gpu0',
        'e-gpu0-kms',
        'e-kms-policy',
        'e-gpu0-gpu1',
        'e-gpu1-gpu3',
        'e-gpu2-gpu3',
        'e-gpu0-gpu2',
        'e-gpu0-manifest',
      ],
      activeEdgesUnprotected: ['e-dsA-gpu0', 'e-dsB-gpu0', 'e-dsC-gpu0'],
    },
  ],
  graph: {
    protected: {
      nodes: [
        // Three sealed dataset owners on the left
        {
          id: 'ds-a',
          type: 'dataSource',
          x: 20,
          y: 60,
          data: {
            label: 'Sealed · Hospital A',
            dataType: 'EHR · SFT pairs',
            recordCount: '820k',
            tags: ['HKDF', 'HIPAA', 'owner-A'],
          },
        },
        {
          id: 'ds-b',
          type: 'dataSource',
          x: 20,
          y: 230,
          data: {
            label: 'Sealed · Hospital B',
            dataType: 'preference pairs',
            recordCount: '410k',
            tags: ['HKDF', 'GDPR', 'owner-B'],
          },
        },
        {
          id: 'ds-c',
          type: 'dataSource',
          x: 20,
          y: 400,
          data: {
            label: 'Sealed · Bank C',
            dataType: 'PT corpus · 1.2B tok',
            recordCount: '1.2B',
            tags: ['HKDF', 'PCI', 'owner-C'],
          },
        },

        // KMS centered above gpu0 (the leader rank). gpu0 spans x=280-490
        // (center 385); kms w=200 → x=285 puts kms-center at 385. The
        // gpu0.kms (Top) → kms.bottom edge is now a straight vertical with
        // no diagonal. Trade-off: the kms→policy edge passes through the
        // gpu0/gpu2 column. We prioritize the leader↔KMS attestation line
        // because it's the demo's central visual claim ("compose-hash chains
        // to KMS"); the kms→policy line is a supporting governance edge.
        {
          id: 'kms',
          type: 'kms',
          x: 285,
          y: 20,
          data: {
            attestedCount: 4,
            keysDistributed: 3,
            label: 'dstack-kms',
          },
        },

        // 2×2 TEE-GPU cluster — 4× H200 nodes in NVLink mesh. Rank-specific
        // duties are short enough to fit the node card without truncation.
        {
          id: 'gpu0',
          type: 'cvm',
          x: 280,
          y: 170,
          data: {
            id: 'gpu0',
            label: 'rank 0 · leader',
            status: 'processing',
            modelLoaded: 'TRL · SFT · Llama-3.1-8B',
            telemetry: { cpu: 38, gpu: 92, mem: 71 },
            attestationVerified: true,
            computeBadge: 'TDX + H200',
          },
        },
        {
          id: 'gpu1',
          type: 'cvm',
          x: 540,
          y: 170,
          data: {
            id: 'gpu1',
            label: 'rank 1',
            status: 'processing',
            modelLoaded: 'FSDP shard · params',
            telemetry: { cpu: 36, gpu: 90, mem: 68 },
            attestationVerified: true,
            computeBadge: 'TDX + H200',
          },
        },
        {
          id: 'gpu2',
          type: 'cvm',
          x: 280,
          y: 350,
          data: {
            id: 'gpu2',
            label: 'rank 2',
            status: 'processing',
            modelLoaded: 'FSDP shard · grads',
            telemetry: { cpu: 35, gpu: 88, mem: 66 },
            attestationVerified: true,
            computeBadge: 'TDX + H200',
          },
        },
        {
          id: 'gpu3',
          type: 'cvm',
          x: 540,
          y: 350,
          data: {
            id: 'gpu3',
            label: 'rank 3',
            status: 'processing',
            modelLoaded: 'FSDP shard · optimizer',
            telemetry: { cpu: 37, gpu: 91, mem: 70 },
            attestationVerified: true,
            computeBadge: 'TDX + H200',
          },
        },

        // Policy centered below gpu2, same x-alignment as KMS so the
        // KMS↔policy edge is a straight vertical at x=385 (gpu0/gpu2
        // column-center). policy w=210 → x=275 puts center at x=380, close
        // enough to KMS center (385) for a near-vertical line.
        {
          id: 'policy',
          type: 'policyContract',
          x: 275,
          y: 540,
          data: {
            mode: 'multiSig',
            owners: [
              { name: 'Hospital A', approved: true },
              { name: 'Hospital B', approved: true },
              { name: 'Bank C', approved: true },
            ],
          },
        },

        // Signed Training Manifest — output artifact on the right
        {
          id: 'manifest',
          type: 'signedArtifact',
          x: 820,
          y: 260,
          data: {
            label: 'Training Manifest',
            fields: [
              { k: 'phase', v: 'SFT' },
              { k: 'datasets', v: '3 hashes' },
              { k: 'compose-hash', v: '0xa1b2…' },
              { k: 'model checksum', v: 'sha256 ✓' },
            ],
            tags: ['Sign-RPC', 'app-key', 'TDX root'],
          },
        },
      ],
      edges: [
        // Datasets → cluster ingress (rank 0 streams shards to peers)
        { id: 'e-dsA-gpu0', source: 'ds-a', target: 'gpu0', color: '#8b9fe0' },
        { id: 'e-dsB-gpu0', source: 'ds-b', target: 'gpu0', color: '#8b9fe0' },
        { id: 'e-dsC-gpu0', source: 'ds-c', target: 'gpu0', color: '#8b9fe0' },

        // Cluster-level attestation: ranks 1–3 attest through the leader
        // (rank 0) so the visual stays clean. The aggregated cluster quote
        // ascends a single edge to KMS — that edge is `e-gpu0-kms`.
        {
          id: 'e-gpu1-gpu0',
          source: 'gpu1',
          target: 'gpu0',
          color: '#c5ff2e',
          dashed: true,
        },
        {
          id: 'e-gpu2-gpu0',
          source: 'gpu2',
          target: 'gpu0',
          color: '#c5ff2e',
          dashed: true,
        },
        {
          id: 'e-gpu3-gpu0',
          source: 'gpu3',
          target: 'gpu0',
          color: '#c5ff2e',
          dashed: true,
        },
        {
          id: 'e-gpu0-kms',
          source: 'gpu0',
          target: 'kms',
          color: '#c5ff2e',
          sourceHandle: 'kms',
        },

        // KMS quorum check against on-chain DstackApp.sol
        {
          id: 'e-kms-policy',
          source: 'kms',
          target: 'policy',
          color: '#aabbff',
          sourceHandle: 'keys-out',
        },

        // NVLink mesh — encrypted gradient exchange between ranks (NV-CSE).
        // Horizontal pairs (gpu0↔gpu1, gpu2↔gpu3) use default Right→Left
        // handles for a straight east line. Vertical pairs (gpu0↔gpu2,
        // gpu1↔gpu3) need Bottom (receipt-out) → Top (top-in) for a straight
        // south line — the default Right→Left would create a wraparound.
        // Horizontal NVLink pairs need EXPLICIT telemetry source — without
        // it, RF picks the first available source on the node, which may
        // not be the Right side and produces a misaligned/diagonal line.
        // Telemetry (Right at top-[44px]) → default target (Left at
        // top-[44px]) gives a perfectly straight east horizontal.
        {
          id: 'e-gpu0-gpu1',
          source: 'gpu0',
          target: 'gpu1',
          color: '#c5ff2e',
          sourceHandle: 'telemetry',
        },
        {
          id: 'e-gpu1-gpu3',
          source: 'gpu1',
          target: 'gpu3',
          color: '#c5ff2e',
          sourceHandle: 'receipt-out',
          targetHandle: 'top-in',
        },
        {
          id: 'e-gpu2-gpu3',
          source: 'gpu2',
          target: 'gpu3',
          color: '#c5ff2e',
          sourceHandle: 'telemetry',
        },
        {
          id: 'e-gpu0-gpu2',
          source: 'gpu0',
          target: 'gpu2',
          color: '#c5ff2e',
          sourceHandle: 'receipt-out',
          targetHandle: 'top-in',
        },

        // Rank 0 → manifest (signed audit artifact out)
        {
          id: 'e-gpu0-manifest',
          source: 'gpu0',
          target: 'manifest',
          color: '#aabbff',
          sourceHandle: 'receipt-out',
        },
      ],
    },
    unprotected: {
      nodes: [
        {
          id: 'ds-a',
          type: 'dataSource',
          x: 20,
          y: 60,
          data: {
            label: 'Plaintext · Hospital A',
            dataType: 'EHR · raw',
            recordCount: '820k',
            tags: ['Cleartext', 'IAM-only'],
          },
        },
        {
          id: 'ds-b',
          type: 'dataSource',
          x: 20,
          y: 230,
          data: {
            label: 'Plaintext · Hospital B',
            dataType: 'preference pairs',
            recordCount: '410k',
            tags: ['Cleartext', 'IAM-only'],
          },
        },
        {
          id: 'ds-c',
          type: 'dataSource',
          x: 20,
          y: 400,
          data: {
            label: 'Plaintext · Bank C',
            dataType: 'PT corpus',
            recordCount: '1.2B',
            tags: ['Cleartext', 'IAM-only'],
          },
        },
        {
          id: 'gpu0',
          type: 'cvm',
          x: 400,
          y: 230,
          data: {
            id: 'gpu0',
            label: 'Standard GPU Cluster',
            status: 'processing',
            modelLoaded: 'unattested',
            telemetry: { cpu: 38, gpu: 92, mem: 71 },
            attestationVerified: false,
            computeBadge: 'Standard A100/H100',
          },
        },
      ],
      edges: [
        { id: 'e-dsA-gpu0', source: 'ds-a', target: 'gpu0', color: '#8b9fe0' },
        { id: 'e-dsB-gpu0', source: 'ds-b', target: 'gpu0', color: '#8b9fe0' },
        { id: 'e-dsC-gpu0', source: 'ds-c', target: 'gpu0', color: '#8b9fe0' },
      ],
    },
  },
}

export default function PrivateTrainingCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
