import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'model-weights',
  label: 'Sealing Model Weights',
  title: 'Sealing Model Weights on dstack',
  subtitle:
    'Encrypt weights to a future build’s compose-hash; on-chain revocation kills access globally, in real time',
  accentColor: 'phalaBlue',
  steps: [
    {
      id: 'register-build',
      title: 'Reproducible Build → Register On-Chain',
      titleUnprotected: 'Push to a Provider Registry',
      description:
        'Owner builds the serving stack reproducibly, then registers (osImageHash, compose-hash, app_id) in DstackApp.sol — the on-chain whitelist that gates KMS key release. Anyone can re-derive the hashes from public source.',
      descriptionUnprotected:
        'Push to a cloud registry, hope nobody changes it. The provider can rotate the binary with no on-chain record and no signature.',
      withConfidentialAI:
        'Reproducibility + on-chain registration turn "trust the operator" into "trust the recipe." No Phala signature in the chain.',
      withoutConfidentialAI:
        'A registry tag tells you nothing about what code actually serves the model.',
      activeEdges: ['e-owner-policy'],
      activeEdgesUnprotected: ['e-owner-registry'],
    },
    {
      id: 'seal-to-recipe',
      title: 'Seal Weights to the Recipe, Not a Server',
      titleUnprotected: 'Trust Provider-Managed Encryption',
      description:
        'Owner derives the wrap key locally: HKDF(kms_root_pubkey, app_id, compose_hash). Envelope-encrypts weights, uploads ciphertext to any registry. The owner never talks to Phala and never trusts a specific CVM — the key targets a future build matching the recipe.',
      descriptionUnprotected:
        'Provider KMS wraps your weights with the provider’s own key. They can decrypt at will.',
      withConfidentialAI:
        'Stolen ciphertext is useless. The wrap key only materializes inside an attested CVM whose compose-hash matches what the owner sealed against.',
      withoutConfidentialAI:
        'The provider holds the keys and the data; one breach gets both.',
      activeEdges: ['e-owner-policy', 'e-owner-registry'],
      activeEdgesUnprotected: ['e-owner-registry'],
    },
    {
      id: 'cvm-boot-quote',
      title: 'CVM Boot → TDX Quote',
      titleUnprotected: 'Server Loads Model from Storage',
      description:
        'dstack-vmm boots the App CVM. dstack-guest-agent generates a TDX quote covering MRTD + RTMR0–2 and extends RTMR3 with (app_id, compose-hash). On H100/H200/Blackwell the GPU contributes a combined CPU + GPU quote.',
      descriptionUnprotected:
        'A standard VM boots; the provider mounts decrypted weights into it. No hardware attestation.',
      withConfidentialAI:
        'The TDX quote is an unforgeable hardware signature, binding CVM identity to firmware, kernel, and the exact compose-hash.',
      withoutConfidentialAI:
        '"Encryption at rest" is undone the moment the provider decrypts to load the model.',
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
        'CVM calls GetAppKey(app_id, attestation) over RA-TLS. KMS verifies the quote, asks DstackApp.sol if the triple is registered, then re-derives the same wrap key the owner sealed against. KMS does not store keys — it re-derives them deterministically.',
      descriptionUnprotected:
        'Provider hands a decryption key to whoever asks. The IAM gate is one the provider also controls.',
      withConfidentialAI:
        'KMS-as-derivation, not KMS-as-vault. There is no stored key to steal — only re-derivation for an attested identity that the contract allows.',
      withoutConfidentialAI:
        'Stored keys are stealable. Access logs are provider-controlled.',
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
        'Owner removes the compose-hash from DstackApp.sol. The next GetAppKey from any CVM on that build is rejected — globally, on any operator, without a phone call. Kills BYOVE (Bring Your Own Vulnerable Enclave): a flawed build loses unwrap everywhere at once.',
      descriptionUnprotected:
        'You email support and wait. Cross-cluster revocation depends on the provider deploying it consistently.',
      withConfidentialAI:
        'On-chain revocation is the kill switch the provider model has never had: instant, global, operator-independent.',
      withoutConfidentialAI:
        'Once an old flawed build is in production, removing it is a coordination problem.',
      activeEdges: [
        'e-owner-policy',
        'e-owner-registry',
        'e-registry-cvm',
        'e-cvm-kms',
        'e-kms-policy',
        'e-owner-revoke',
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
        {
          id: 'e-owner-revoke',
          source: 'owner',
          target: 'policy',
          color: '#dc2626',
          sourceHandle: 'verify-out',
          dashed: true,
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
