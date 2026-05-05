import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'private-inference',
  label: 'Private Inference',
  title: 'Private Inference on dstack',
  subtitle:
    'Two-hop RA-TLS into a fleet of attested model CVMs — verifiable, no-log by construction',
  accentColor: 'phalaBlue',
  steps: [
    {
      id: 'verify-build',
      title: 'Verify the Build Before Sending One Byte',
      titleUnprotected: 'Trust the Provider',
      description:
        'Client SDK fetches each candidate CVM’s TDX quote and runs dcap-qvl locally — confirms the build matches a no-log entry in DstackApp.sol. The trust decision is client-side; Phala is not asked to vouch for itself.',
      descriptionUnprotected:
        'The client trusts the provider’s endpoint and CA. No way to verify what software is running or whether logging is enabled.',
      withConfidentialAI:
        'User holds the trust root, anchored in Intel’s TDX hardware signature.',
      withoutConfidentialAI:
        'A model name in a dropdown is a leap of faith — no signal about logging.',
      activeEdges: ['e-client-gateway'],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
    {
      id: 'two-hop-ratls',
      title: 'Two-Hop RA-TLS — The Channel Terminates Inside the CVM',
      titleUnprotected: 'Standard TLS to a Load Balancer',
      description:
        'Client opens RA-TLS to dstack-gateway; gateway opens RA-TLS to the chosen model CVM. Each cert embeds a live TDX quote — plaintext exists only inside three TDX-isolated memory regions: client, gateway CVM, model CVM.',
      descriptionUnprotected:
        'TLS terminates at the provider’s load balancer. Plaintext travels the provider’s internal network with no cryptographic binding to running code.',
      withConfidentialAI:
        'RA-TLS binds the session key to the hardware quote — same idea as EKM-bound attestation. Defeats man-in-the-middle at the edge.',
      withoutConfidentialAI:
        '"Encrypted in transit" is only as strong as the provider’s ingress, which sees plaintext.',
      activeEdges: ['e-client-gateway', 'e-gateway-m2'],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
    {
      id: 'sealed-inference',
      title: 'Inference Inside the Combined CPU + GPU TEE',
      titleUnprotected: 'Inference on Standard GPUs',
      description:
        'vLLM runs in TDX-encrypted CPU memory; weights, KV cache, attention live in NVIDIA-Confidential GPU memory (H100/H200/Blackwell). The combined quote includes the GPU’s Confidential mode as a measured field.',
      descriptionUnprotected:
        'Inference runs in standard memory. Hypervisor, host OS, and any operator with access can observe the prompt, weights, and response.',
      withConfidentialAI:
        'Plaintext exists only on the CPU/GPU die. The quote proves the GPU is running confidentially — not just that it is an H100.',
      withoutConfidentialAI:
        'A memory dump captures everything. "Supports TEE" is meaningless if the deployment doesn’t use it.',
      activeEdges: [
        'e-client-gateway',
        'e-gateway-m2',
        'e-gateway-kms',
        'e-m1-kms',
        'e-m2-kms',
        'e-m3-kms',
        'e-kms-policy',
      ],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
    {
      id: 'signed-receipt',
      title: 'Signed Receipt — Independent Proof of the Inner Hop',
      titleUnprotected: 'Response Returned',
      description:
        'Before the response leaves the model CVM, dstack-guest-agent appends a signed receipt: { model_id, prompt_hash, response_hash, app_id, compose_hash, ts }. Signing key chains to the on-chain DstackApp.sol entry + Intel’s TDX root. Client verifies offline.',
      descriptionUnprotected:
        'Plain HTTP response. No cryptographic binding between "the model card you saw" and the binary that ran.',
      withConfidentialAI:
        'The receipt is the inner hop’s independent proof — the client never trusts the gateway to verify the model CVM.',
      withoutConfidentialAI:
        'Whatever the response says it came from is whatever the provider chooses to claim.',
      activeEdges: [
        'e-client-gateway',
        'e-gateway-m2',
        'e-gateway-kms',
        'e-m2-kms',
        'e-kms-policy',
        'e-m2-receipt',
      ],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
    {
      id: 'mathematical-no-log',
      title: 'Mathematical No-Collection — Property of the Compose-Hash',
      titleUnprotected: 'Trust the Privacy Policy',
      description:
        'Client matches receipt.compose_hash against the on-chain no-log entry. The compose is public — no log volumes, no telemetry, no exfil paths. By construction, the build that ran physically cannot retain. Revoke on-chain → KMS denies that build globally.',
      descriptionUnprotected:
        '"Zero retention" is text on a marketing page. Revocation is a support ticket.',
      withConfidentialAI:
        'No-log is a property of the recipe, not the operator. Revocation is on-chain and instant.',
      withoutConfidentialAI:
        'Privacy policies depend on controls you cannot inspect.',
      activeEdges: [
        'e-client-gateway',
        'e-gateway-m2',
        'e-gateway-kms',
        'e-m2-kms',
        'e-kms-policy',
        'e-m2-receipt',
        'e-client-policy',
      ],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
  ],
  graph: {
    protected: {
      nodes: [
        {
          id: 'client',
          type: 'client',
          x: 30,
          y: 280,
          data: { activeRequests: 1, label: 'Client + SDK', verifier: true },
        },
        {
          id: 'gateway',
          type: 'gateway',
          x: 260,
          y: 280,
          data: { raTlsBound: true, attestationVerified: true },
        },
        {
          id: 'm1',
          type: 'cvm',
          x: 540,
          y: 80,
          data: {
            id: 'm1',
            label: 'vLLM · Llama 3.1 70B',
            status: 'ready',
            modelLoaded: 'compose 0xa1b2…',
            telemetry: { cpu: 22, gpu: 35, mem: 38 },
            attestationVerified: true,
            computeBadge: 'TDX + H100',
          },
        },
        {
          id: 'm2',
          type: 'cvm',
          x: 540,
          y: 280,
          data: {
            id: 'm2',
            label: 'vLLM · DeepSeek V3',
            status: 'processing',
            modelLoaded: 'compose 0xc3d4…',
            telemetry: { cpu: 55, gpu: 78, mem: 64 },
            attestationVerified: true,
            computeBadge: 'TDX + H200',
          },
        },
        {
          id: 'm3',
          type: 'cvm',
          x: 540,
          y: 480,
          data: {
            id: 'm3',
            label: 'vLLM · Qwen2.5-Coder',
            status: 'ready',
            modelLoaded: 'compose 0xe5f6…',
            telemetry: { cpu: 18, gpu: 28, mem: 32 },
            attestationVerified: true,
            computeBadge: 'TDX + H100',
          },
        },
        {
          id: 'kms',
          type: 'kms',
          x: 260,
          y: 30,
          data: {
            attestedCount: 4,
            keysDistributed: 4,
            label: 'dstack-kms',
          },
        },
        {
          id: 'policy',
          type: 'policyContract',
          x: 260,
          y: 540,
          data: { osImages: 1, apps: 4 },
        },
      ],
      edges: [
        {
          id: 'e-client-gateway',
          source: 'client',
          target: 'gateway',
          color: '#8b9fe0',
        },
        {
          id: 'e-gateway-m1',
          source: 'gateway',
          target: 'm1',
          color: '#8b9fe0',
        },
        {
          id: 'e-gateway-m2',
          source: 'gateway',
          target: 'm2',
          color: '#8b9fe0',
        },
        {
          id: 'e-gateway-m3',
          source: 'gateway',
          target: 'm3',
          color: '#8b9fe0',
        },
        {
          id: 'e-gateway-kms',
          source: 'gateway',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'telemetry',
        },
        {
          id: 'e-m1-kms',
          source: 'm1',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'kms',
        },
        {
          id: 'e-m2-kms',
          source: 'm2',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'kms',
        },
        {
          id: 'e-m3-kms',
          source: 'm3',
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
          id: 'e-m2-receipt',
          source: 'm2',
          target: 'client',
          color: '#fbbf24',
          sourceHandle: 'receipt-out',
          targetHandle: 'receipt-in',
        },
        {
          id: 'e-client-policy',
          source: 'client',
          target: 'policy',
          color: '#f59e0b',
          sourceHandle: 'verify-out',
          dashed: true,
        },
      ],
    },
    unprotected: {
      nodes: [
        {
          id: 'client',
          type: 'client',
          x: 30,
          y: 280,
          data: { activeRequests: 1, label: 'Client', verifier: false },
        },
        {
          id: 'gateway',
          type: 'cvm',
          x: 280,
          y: 280,
          data: {
            id: 'gateway',
            label: 'Provider Load Balancer',
            status: 'serving',
            modelLoaded: 'std TLS terminator',
            telemetry: { cpu: 30, gpu: 0, mem: 25 },
            attestationVerified: false,
            computeBadge: 'Standard VM',
          },
        },
      ],
      edges: [
        {
          id: 'e-client-gateway',
          source: 'client',
          target: 'gateway',
          color: '#8b9fe0',
        },
      ],
    },
  },
}

export default function PrivateInferenceCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
