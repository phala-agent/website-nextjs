import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'private-inference',
  label: 'Private Inference',
  title: 'Private Inference on dstack',
  subtitle:
    'ACI gateway attestation, signed receipts, and verified upstream model sessions',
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
      title: 'Signed ACI Receipt — Proof for This Response',
      titleUnprotected: 'Response Returned',
      description:
        'After the gateway observes the final response bytes, it signs an ACI receipt with its attested receipt key. The receipt commits request hash, response hash, selected route, upstream.verified, and the session_id for deeper audit.',
      descriptionUnprotected:
        'Plain HTTP response. No cryptographic binding between "the model card you saw" and the binary that ran.',
      withConfidentialAI:
        'The receipt verifies under the gateway keyset from the fresh ACI attestation report.',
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
        'Client verifies the gateway attestation policy and follows upstream.verified.session_id to inspect the provider evidence for the serving model. Missing or failed verification is a fail-closed signal, not a soft warning.',
      descriptionUnprotected:
        '"Zero retention" is text on a marketing page. Revocation is a support ticket.',
      withConfidentialAI:
        'Privacy depends on accepted workload identity, enforced channel binding, and verified upstream evidence.',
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
      // Layout:
      //   kms       (top of x=260 spine)
      //   client → gateway → [m1 (top), m2 (mid), m3 (bottom)]
      //   policy    (bottom of x=260 spine)
      //
      // x=260 vertical spine carries gateway + kms + policy so KMS↔policy and
      // gateway-telemetry → KMS are clean verticals. m1/m2/m3 stack at x=540
      // so gateway → mN edges fan east + slight up/level/down.
      nodes: [
        {
          id: 'client',
          type: 'client',
          x: 30,
          y: 230,
          data: { activeRequests: 1, label: 'Client + SDK', verifier: true },
        },
        {
          id: 'gateway',
          type: 'gateway',
          x: 260,
          y: 230,
          data: { raTlsBound: true, attestationVerified: true },
        },
        {
          // Same flow-Y as KMS (y=30). Combined with the fixed `!top-[70px]`
          // pin on both KMS.right-in and CVM.kms-side handles, this puts both
          // handles at flow y = 30 + 70 = 100 → 100% horizontal connection.
          id: 'm1',
          type: 'cvm',
          x: 540,
          y: 30,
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
          y: 230,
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
          y: 430,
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
          // KMS at the same x as gateway so gateway.telemetry (Top) → kms
          // (Bottom) is a perfectly straight vertical. KMS w=200, gateway
          // w=190 — center match: kms.x = 260+(190-200)/2 = 255.
          id: 'kms',
          type: 'kms',
          x: 255,
          y: 30,
          data: {
            attestedCount: 4,
            keysDistributed: 4,
            label: 'dstack-kms',
          },
        },
        {
          // Policy at the same center x as KMS — kms.keys-out drops vertically.
          // policy w=210, to center on kms's center (355): policy.x = 250.
          id: 'policy',
          type: 'policyContract',
          x: 250,
          y: 480,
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
          color: '#c5ff2e',
          sourceHandle: 'telemetry',
        },
        {
          // m1 sits at the same Y as KMS, immediately to the east. The
          // shortest path is m1's LEFT edge → KMS's RIGHT edge — a single
          // horizontal line. (m2 and m3 below kms still use the Top→Bottom
          // pattern because they're vertically separated.)
          id: 'e-m1-kms',
          source: 'm1',
          target: 'kms',
          color: '#c5ff2e',
          sourceHandle: 'kms-side',
          targetHandle: 'right-in',
        },
        {
          id: 'e-m2-kms',
          source: 'm2',
          target: 'kms',
          color: '#c5ff2e',
          sourceHandle: 'kms',
        },
        {
          id: 'e-m3-kms',
          source: 'm3',
          target: 'kms',
          color: '#c5ff2e',
          sourceHandle: 'kms',
        },
        {
          id: 'e-kms-policy',
          source: 'kms',
          target: 'policy',
          color: '#aabbff',
          sourceHandle: 'keys-out',
        },
        {
          // ACI receipt returned to the client after the gateway observes and
          // signs the final response bytes. Route it below the request path so
          // the receipt path is visually distinct.
          id: 'e-m2-receipt',
          source: 'gateway',
          target: 'client',
          color: '#aabbff',
          sourceHandle: 'receipt-out',
          targetHandle: 'receipt-in',
        },
        {
          id: 'e-client-policy',
          source: 'client',
          target: 'policy',
          color: '#aabbff',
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
