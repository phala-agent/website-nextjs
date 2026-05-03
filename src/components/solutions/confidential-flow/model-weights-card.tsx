import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'model-weights',
  label: 'Sealing Model Weights',
  title: 'Sealing Model Weights on dstack',
  subtitle:
    'Encrypt weights to a future build’s compose-hash; on-chain revocation kills access globally, in real time',
  accentColor: 'violet',
  steps: [
    {
      id: 'register-build',
      title: 'Reproducible Build → Register On-Chain',
      titleUnprotected: 'Push to a Provider Registry',
      description:
        'The model owner builds the serving stack (vLLM compose + dstack-os) reproducibly. compose-hash is a hash of the docker-compose plus pinned image digests; osImageHash is a hash of the dstack-os image. The owner registers (osImageHash, compose-hash, app_id) in DstackApp.sol — the on-chain whitelist that gates KMS key release. Because the build is reproducible, anyone can re-derive the same hashes from public source. Registration is auditable, not a trust statement.',
      descriptionUnprotected:
        'Push your model to a cloud registry, fork the inference image, hope nobody changes it. The provider can rotate the binary or replace it under you and there is no on-chain record, no signature, no way for anyone else to audit what is supposed to be running.',
      withConfidentialAI:
        'Reproducibility + on-chain registration turn "trust the operator" into "trust the recipe." A third party can independently re-derive the registered hashes from the published source — no Phala signature in the chain.',
      withoutConfidentialAI:
        'A registry tag (vendor:v1.4.2) tells you nothing about what code actually serves the model. Nothing on-chain, nothing reproducible, nothing audit-grade.',
      activeEdges: ['e-owner-policy'],
      activeEdgesUnprotected: ['e-owner-registry'],
    },
    {
      id: 'seal-to-recipe',
      title: 'Seal Weights to the Recipe, Not a Server',
      titleUnprotected: 'Trust Provider-Managed Encryption',
      description:
        'Owner derives the wrap key locally: HKDF(kms_root_pubkey, app_id, compose_hash). Encrypts weights with envelope encryption — a random DEK wraps the weights, the derived KEK wraps the DEK. Uploads ciphertext to any registry (S3, IPFS, your own bucket). Critically: the owner never talks to Phala and never trusts a specific running CVM. The wrap key targets a future build matching the recipe.',
      descriptionUnprotected:
        'Provider-managed KMS wraps your weights with the provider’s own key. The provider can decrypt them at any time. A compromised admin account, a misconfigured IAM policy, or a stolen storage credential exposes the model.',
      withConfidentialAI:
        'Sealing is recipe-bound. Stolen ciphertext is useless because the wrap key only materializes inside an attested CVM whose compose-hash matches what the owner sealed against — not because the cloud provider chose to keep it secret.',
      withoutConfidentialAI:
        'Provider-managed encryption is the strongest version of "trust the provider." The provider holds the keys and the data; one breach of either side gets both.',
      activeEdges: ['e-owner-policy', 'e-owner-registry'],
      activeEdgesUnprotected: ['e-owner-registry'],
    },
    {
      id: 'cvm-boot-quote',
      title: 'CVM Boot → TDX Quote',
      titleUnprotected: 'Server Loads Model from Storage',
      description:
        'dstack-vmm boots the App CVM. dstack-guest-agent generates a TDX quote covering MRTD (firmware) + RTMR0–2 (hardware setup, kernel, initrd) and extends RTMR3 with (app_id, compose-hash, instance-id). On H100/H200/Blackwell the GPU contributes its half — a combined CPU + GPU quote where Confidential mode is a measured field, not a config flag.',
      descriptionUnprotected:
        'A standard VM boots and pulls weights from the encrypted bucket. The provider mounts the decrypted weights into the VM. There is no hardware attestation, so what code actually loads the model is what the provider claims it is.',
      withConfidentialAI:
        'The TDX quote is an unforgeable hardware signature. It binds the CVM identity to specific firmware, kernel, initrd, and the exact compose-hash the owner sealed against. Bit-for-bit deviation = different hash = different identity.',
      withoutConfidentialAI:
        '"Encryption at rest" is undone the moment the provider decrypts to load the model. After that everything depends on the provider’s internal access controls.',
      activeEdges: [
        'e-owner-policy',
        'e-owner-registry',
        'e-registry-cvm',
        'e-cvm-kms',
      ],
      activeEdgesUnprotected: ['e-owner-registry', 'e-registry-cvm'],
    },
    {
      id: 'attestation-gated-rederive',
      title: 'Attestation-Gated Re-Derive (KMS Never Stores)',
      titleUnprotected: 'Provider Decrypts Weights',
      description:
        'App CVM calls GetAppKey(app_id, attestation) over RA-TLS. dstack-kms verifies the quote with dcap-qvl, extracts compose-hash from RTMR3, asks DstackApp.sol whether (osImageHash, compose-hash, app_id) is registered. Only if yes does KMS re-derive the same wrap key the owner sealed against — KMS does not store keys, it re-derives them deterministically from its root and the attested identity. Returns over RA-TLS. The DEK exists in plaintext only inside the CVM’s TDX-encrypted memory.',
      descriptionUnprotected:
        'Provider hands a decryption key to a process that asked for it. The key is held by the provider’s KMS; access is gated by IAM policies the provider also controls. Whoever can edit the IAM policy can read the model.',
      withConfidentialAI:
        'KMS-as-derivation rather than KMS-as-vault is the entire trick. There is no key to steal because there is no key stored — the KMS reconstructs it on demand only for the attested identity that the contract allows.',
      withoutConfidentialAI:
        'Stored keys are stealable. The provider’s key access logs are themselves provider-controlled. The model owner cannot prove who decrypted what.',
      activeEdges: [
        'e-owner-policy',
        'e-owner-registry',
        'e-registry-cvm',
        'e-cvm-kms',
        'e-kms-policy',
      ],
      activeEdgesUnprotected: ['e-owner-registry', 'e-registry-cvm'],
    },
    {
      id: 'global-revocation',
      title: 'Real-Time On-Chain Revocation Kills BYOVE',
      titleUnprotected: 'Revocation Is a Support Ticket',
      description:
        'Owner removes the compose-hash from DstackApp.sol. The very next GetAppKey call from any CVM running that build is rejected — globally, in any cluster, on any operator, without a phone call. This kills BYOVE (Bring Your Own Vulnerable Enclave): if a build has a published flaw, anyone running it loses the ability to unwrap weights everywhere at once. Reproducibility makes the inverse possible too: anyone can prove a *new* build is safe by re-deriving its hash and seeing it appear on-chain.',
      descriptionUnprotected:
        'You email support, escalate, wait. Meanwhile every running instance of the old build still has the key in memory. Cross-cluster revocation depends on the provider deploying it consistently — not something you can independently verify.',
      withConfidentialAI:
        'On-chain revocation is the "kill switch" the provider model has never had: instant, global, operator-independent, mathematically enforced at the next key-request boundary.',
      withoutConfidentialAI:
        'Once an old build with a known flaw is in production, getting it out is a coordination problem with no cryptographic backstop.',
      activeEdges: [
        'e-owner-policy',
        'e-owner-registry',
        'e-registry-cvm',
        'e-cvm-kms',
        'e-kms-policy',
      ],
      activeEdgesUnprotected: ['e-owner-registry', 'e-registry-cvm'],
    },
  ],
  graph: {
    protected: {
      nodes: [
        {
          id: 'owner',
          type: 'client',
          x: 30,
          y: 60,
          data: {
            label: 'Model Owner',
            activeRequests: 1,
            verifier: true,
          },
        },
        {
          id: 'registry',
          type: 'modelRegistry',
          x: 30,
          y: 320,
          data: { modelName: 'Llama 3.1 70B', encrypted: true },
        },
        {
          id: 'cvm-1',
          type: 'cvm',
          x: 350,
          y: 280,
          data: {
            id: 'cvm-1',
            label: 'App CVM (vLLM)',
            status: 'ready',
            modelLoaded: 'compose 0xa1b2…',
            telemetry: { cpu: 18, gpu: 28, mem: 35 },
            attestationVerified: true,
            computeBadge: 'TDX + H100',
          },
        },
        {
          id: 'kms',
          type: 'kms',
          x: 620,
          y: 60,
          data: {
            attestedCount: 1,
            keysDistributed: 1,
            label: 'dstack-kms',
          },
        },
        {
          id: 'policy',
          type: 'policyContract',
          x: 620,
          y: 480,
          data: { osImages: 1, apps: 1 },
        },
      ],
      edges: [
        {
          id: 'e-owner-policy',
          source: 'owner',
          target: 'policy',
          color: '#fbbf24',
        },
        {
          id: 'e-owner-registry',
          source: 'owner',
          target: 'registry',
          color: '#a78bfa',
        },
        {
          id: 'e-registry-cvm',
          source: 'registry',
          target: 'cvm-1',
          color: '#a78bfa',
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
      ],
    },
    unprotected: {
      nodes: [
        {
          id: 'owner',
          type: 'client',
          x: 30,
          y: 60,
          data: {
            label: 'Model Owner',
            activeRequests: 1,
            verifier: false,
          },
        },
        {
          id: 'registry',
          type: 'modelRegistry',
          x: 30,
          y: 320,
          data: { modelName: 'Llama 3.1 70B', encrypted: false },
        },
        {
          id: 'cvm-1',
          type: 'cvm',
          x: 350,
          y: 280,
          data: {
            id: 'cvm-1',
            label: 'Provider Server',
            status: 'ready',
            modelLoaded: 'unattested',
            telemetry: { cpu: 18, gpu: 28, mem: 35 },
            attestationVerified: false,
            computeBadge: 'Standard VM',
          },
        },
      ],
      edges: [
        {
          id: 'e-owner-registry',
          source: 'owner',
          target: 'registry',
          color: '#a78bfa',
        },
        {
          id: 'e-registry-cvm',
          source: 'registry',
          target: 'cvm-1',
          color: '#a78bfa',
        },
      ],
    },
  },
}

export default function ModelWeightsCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
