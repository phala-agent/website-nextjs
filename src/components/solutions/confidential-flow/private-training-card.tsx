import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'private-training',
  label: 'Private Training / Fine-tuning',
  title: 'Confidential Training on dstack',
  subtitle:
    'Sealed datasets, attested training, signed Training Manifest binding code · data · model',
  accentColor: 'sky',
  steps: [
    {
      id: 'multi-owner-sealing',
      title: 'Multi-Owner Sealing at Source',
      titleUnprotected: 'Ship Data to a Central Pipeline',
      description:
        'Each data owner derives the wrap key locally: HKDF(kms_root_pubkey, training_app_id, training_compose_hash, owner_id). Encrypts their dataset, publishes the ciphertext + dataset_hash. Each owner co-registers approval on-chain — today, by signing through a multi-sig wallet that owns DstackApp.sol; native quorum approval is on the dstack roadmap. Plaintext keys never leave each owner’s environment.',
      descriptionUnprotected:
        'Owners ship raw datasets to a central training pipeline. Whoever runs the pipeline can read every row from every contributor. Privacy regulations (GDPR, HIPAA) make this approach legally hostile even when technically possible.',
      withConfidentialAI:
        'Sealing is owner-side and recipe-bound — owners never hand over keys, only ciphertext sealed against a future attested build they’ve reviewed. Multi-sig as DstackApp owner is how multi-owner approval works today; native k-of-n is roadmap.',
      withoutConfidentialAI:
        'Centralized training means centralized blast radius. One compromised pipeline operator breaks every contributor’s dataset at once.',
      activeEdges: ['e-dsA-cvm', 'e-dsB-cvm'],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm'],
    },
    {
      id: 'training-cvm-attestation',
      title: 'Training CVM Attestation',
      titleUnprotected: 'GPU Cluster Provisioned',
      description:
        'dstack-vmm boots the Training CVM. dstack-guest-agent generates a TDX quote covering MRTD + RTMR0–2 + RTMR3 (extended with app_id, compose-hash). The compose-hash pins the framework version (PyTorch / Unsloth), the data pipeline source, the hyperparameter file — every variable that could change behavior. On H100/H200/Blackwell the GPU contributes a combined CPU + GPU quote with Confidential mode as a measured field.',
      descriptionUnprotected:
        'A standard GPU cluster boots and loads the training framework the provider claims to be running. There is no hardware attestation step — what code actually runs is self-reported.',
      withConfidentialAI:
        'A modified line in the data pipeline, a different optimizer flag, a swapped framework version — any of them produces a different compose-hash and fails attestation. The hardware signature pins behavior, not just identity.',
      withoutConfidentialAI:
        '"We ran your training script" is an unsigned claim. A modified script that exfiltrates gradients leaves no cryptographic trail.',
      activeEdges: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-kms'],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm'],
    },
    {
      id: 'co-approval-gate',
      title: 'Co-Approval Gate at Unwrap Time',
      titleUnprotected: 'Provider Manages Data Access',
      description:
        'Training CVM calls GetAppKey per dataset over RA-TLS. dstack-kms verifies the quote with dcap-qvl, then queries DstackApp.sol: are the registered approvers (today: multi-sig signers) all present for this exact compose-hash? Only if yes does KMS deterministically re-derive the per-dataset wrap key. Any single signer can withhold their signature to halt the run. Native k-of-n quorum without multi-sig wrapping is on the roadmap.',
      descriptionUnprotected:
        'Provider IAM policies grant decryption access. Whoever can edit the IAM can grant themselves access. Multi-party data sharing relies on bilateral DPAs, role bindings, and operational trust — none of it cryptographically enforceable.',
      withConfidentialAI:
        'Co-approval is on-chain and machine-checkable. KMS does not release any wrap key without seeing the registered approvers’ signatures. Revoking your approval is one transaction, not a phone call.',
      withoutConfidentialAI:
        'Multi-party governance is an email thread and a Confluence page. There is no cryptographic gate on cross-silo training data access.',
      activeEdges: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-kms', 'e-kms-policy'],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm'],
    },
    {
      id: 'sealed-training-run',
      title: 'Sealed Training Run',
      titleUnprotected: 'Standard Training in Standard Memory',
      description:
        'Forward pass, backward pass, optimizer step — all in TDX-encrypted CPU memory and H100/H200/Blackwell-encrypted GPU memory. Intermediate gradients (which can leak training examples via inversion attacks) and partially-trained weights never leave the confidential boundary. dstack-guest-agent encrypts checkpoints to the CVM’s own key before disk write, so a process restart cannot leak partials.',
      descriptionUnprotected:
        'Training runs on standard GPU instances. Hypervisor and host OS have full read access to guest memory. Intermediate gradients, activations, and the dataset itself are visible to any operator with sufficient access.',
      withConfidentialAI:
        'Gradient inversion is a real, demonstrated attack — reconstructing training examples from intermediate gradients. Hardware memory encryption neutralizes it: gradients exist in plaintext only on the die.',
      withoutConfidentialAI:
        'A memory dump during training exposes raw data, gradients, and partially-trained weights. Everything an attacker needs to reconstruct the training set.',
      activeEdges: ['e-dsA-cvm', 'e-dsB-cvm', 'e-cvm-kms', 'e-kms-policy'],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm'],
    },
    {
      id: 'signed-manifest',
      title: 'Signed Training Manifest = Audit Artifact',
      titleUnprotected: 'Mutable CSV of Training Logs',
      description:
        'When the run finishes, the training app calls dstack-guest-agent’s Sign RPC to emit a Training Manifest: { dataset_hashes, compose_hash, hyperparams, model_checksum, started_at, finished_at }. The signing key is the per-app key derived by dstack-kms from (app_id, compose_hash); the signature chains to Intel’s TDX root + the on-chain DstackApp.sol entry. The manifest is the regulatory artifact — auditors can answer "which datasets were used?" and "was the published config actually run?" without trusting Phala, the operator, or the model owner. (Note: the Sign RPC is shipped today; the manifest schema is what your training app composes on top.)',
      descriptionUnprotected:
        'Training logs are mutable CSV files in the provider’s logging system. There is no cryptographic guarantee they are complete, unaltered, or that the reported config matched what actually ran.',
      withConfidentialAI:
        'The manifest, not the model file, is the regulatory artifact. The signature chain is unforgeable; the contents bind code, data, and output. This is provenance you can give a regulator.',
      withoutConfidentialAI:
        '"Trust us, we trained it on the right data with the right config." Try giving that to an auditor.',
      activeEdges: [
        'e-dsA-cvm',
        'e-dsB-cvm',
        'e-cvm-kms',
        'e-kms-policy',
        'e-cvm-manifest',
      ],
      activeEdgesUnprotected: ['e-dsA-cvm', 'e-dsB-cvm'],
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
            label: 'Training CVM',
            status: 'processing',
            modelLoaded: 'Llama 3.1 8B (LoRA)',
            telemetry: { cpu: 45, gpu: 92, mem: 78 },
            attestationVerified: true,
            computeBadge: 'TDX + H100',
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
        {
          id: 'manifest',
          type: 'signedArtifact',
          x: 880,
          y: 250,
          data: {
            label: 'Training Manifest',
            fields: [
              { k: 'datasets', v: '2 hashes' },
              { k: 'compose-hash', v: '0x4f2c…' },
              { k: 'model checksum', v: 'sha256 ✓' },
            ],
            tags: ['Sign RPC', 'app-key', 'TDX root'],
          },
        },
      ],
      edges: [
        {
          id: 'e-dsA-cvm',
          source: 'ds-a',
          target: 'cvm-1',
          color: '#38bdf8',
        },
        {
          id: 'e-dsB-cvm',
          source: 'ds-b',
          target: 'cvm-1',
          color: '#38bdf8',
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
          id: 'e-cvm-manifest',
          source: 'cvm-1',
          target: 'manifest',
          color: '#fbbf24',
          sourceHandle: 'telemetry',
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
            tags: ['Cleartext', 'IAM-only'],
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
            tags: ['Cleartext', 'IAM-only'],
          },
        },
        {
          id: 'cvm-1',
          type: 'cvm',
          x: 320,
          y: 250,
          data: {
            id: 'cvm-1',
            label: 'Training Pipeline',
            status: 'processing',
            modelLoaded: 'unattested',
            telemetry: { cpu: 45, gpu: 92, mem: 78 },
            attestationVerified: false,
            computeBadge: 'Standard VM',
          },
        },
      ],
      edges: [
        {
          id: 'e-dsA-cvm',
          source: 'ds-a',
          target: 'cvm-1',
          color: '#38bdf8',
        },
        {
          id: 'e-dsB-cvm',
          source: 'ds-b',
          target: 'cvm-1',
          color: '#38bdf8',
        },
      ],
    },
  },
}

export default function PrivateTrainingCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
