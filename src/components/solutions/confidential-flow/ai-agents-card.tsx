import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'ai-agents',
  label: 'AI Agents',
  title: 'Confidential AI Agents on dstack',
  subtitle:
    'Mutual RA-TLS between agent CVMs · compose-hash IS the scope · signed action log',
  accentColor: 'phalaBlue',
  steps: [
    {
      id: 'attested-launch',
      title: 'Attested Launch + Sealed Credentials',
      titleUnprotected: 'Agent Deployed by Provider',
      description:
        'User deploys Agent A. dstack-vmm boots its CVM; the TDX quote covers the compose-hash, which includes the system prompt, model digest, and tool list (all in the docker-compose). The user previously sealed their OAuth tokens against this exact compose-hash. KMS releases the wrap key only after the quote matches.',
      descriptionUnprotected:
        'Standard cloud infra. No independent verification that the binary, prompt, or tool list haven’t been modified.',
      withConfidentialAI:
        'A single-character change to the system prompt → different compose-hash → credentials no longer unwrap.',
      withoutConfidentialAI:
        'A compromised host could swap the binary or rewrite the prompt while reporting the original.',
      activeEdges: ['e-user-agentA', 'e-agentA-kms'],
      activeEdgesUnprotected: ['e-user-agentA'],
    },
    {
      id: 'mutual-ratls',
      title: 'Cross-Agent Mutual RA-TLS',
      titleUnprotected: 'Agent-to-Agent API Calls',
      description:
        'Agent A delegates to Agent B. RA-TLS handshake: each cert embeds a fresh TDX quote. Both sides run dcap-qvl on the peer and check DstackApp.sol for the allowed-delegates whitelist. A compromised host can’t stand in — it can’t produce a valid live quote.',
      descriptionUnprotected:
        'Shared API key over standard TLS. Whoever holds the key can impersonate either side.',
      withConfidentialAI:
        'Mutual RA-TLS makes impersonation cryptographically impossible. Network identity is no longer load-bearing.',
      withoutConfidentialAI:
        'A compromised agent runtime intercepts subtasks, returns plausible-looking results, never detected.',
      activeEdges: [
        'e-user-agentA',
        'e-agentA-kms',
        'e-agentA-agentB',
        'e-agentB-kms',
      ],
      activeEdgesUnprotected: ['e-user-agentA', 'e-agentA-agentB'],
    },
    {
      id: 'compose-is-scope',
      title: 'Compose-Hash IS the Scope',
      titleUnprotected: 'Software-Enforced Permissions',
      description:
        'Tools, credentials, system prompt, model digest — every behavioral knob — lives in the docker-compose. compose-hash is the agent’s on-chain identity. To widen scope, ship a new build, new compose-hash, re-register. No runtime path widens privilege — not even host root.',
      descriptionUnprotected:
        'Permissions are app code + IAM. Operators can patch the policy or hot-reload config.',
      withConfidentialAI:
        'Permission is identity. Configuration-as-code-as-attestation.',
      withoutConfidentialAI:
        'A compromised dependency or hot-reload bug bypasses the rate limits in the runbook.',
      activeEdges: [
        'e-user-agentA',
        'e-agentA-kms',
        'e-agentA-agentB',
        'e-agentB-kms',
        'e-kms-policy',
      ],
      activeEdgesUnprotected: ['e-user-agentA', 'e-agentA-agentB'],
    },
    {
      id: 'bounded-tool-calls',
      title: 'Bounded Outbound Tool Calls',
      titleUnprotected: 'Unbounded Outbound Calls',
      description:
        'Agent calls Gmail. OAuth token leaves the CVM only in the outbound TLS handshake — never sits in plaintext anywhere a host process can read. Gmail is outside the trust boundary, but the agent’s misuse is upper-bounded by the on-chain compose-hash (Gmail.readonly only) and recorded in the action log.',
      descriptionUnprotected:
        'OAuth tokens in env vars or secret managers. Any host process can read them.',
      withConfidentialAI:
        'External services are outside dstack, but agent *behavior* is bounded by attested code.',
      withoutConfidentialAI:
        'A compromised host exposes every API key the agent ever touched.',
      activeEdges: [
        'e-user-agentA',
        'e-agentA-kms',
        'e-agentA-agentB',
        'e-agentB-kms',
        'e-kms-policy',
        'e-agentA-tool',
      ],
      activeEdgesUnprotected: [
        'e-user-agentA',
        'e-agentA-agentB',
        'e-agentA-tool',
      ],
    },
    {
      id: 'signed-action-log',
      title: 'Signed Action Log',
      titleUnprotected: 'Standard Logs',
      description:
        'Every tool call — recipient, payload hash, ts, peer compose-hash — appended inside the CVM and signed with the per-app key via Sign RPC. Operators see only signed log shards; tampering breaks the chain. (Sign RPC ships today; schema is app-side.)',
      descriptionUnprotected:
        'Provider logs with no cryptographic guarantee of completeness or integrity.',
      withConfidentialAI:
        'Signed shards turn compliance into a math problem. Auditors verify without trusting Phala or the operator.',
      withoutConfidentialAI:
        'Honor-system logging. "Prove the agent never did X" gets "we promise it didn’t."',
      activeEdges: [
        'e-user-agentA',
        'e-agentA-kms',
        'e-agentA-agentB',
        'e-agentB-kms',
        'e-kms-policy',
        'e-agentA-tool',
        'e-agentA-log',
      ],
      activeEdgesUnprotected: [
        'e-user-agentA',
        'e-agentA-agentB',
        'e-agentA-tool',
      ],
    },
  ],
  graph: {
    protected: {
      nodes: [
        {
          id: 'user',
          type: 'client',
          x: 30,
          y: 280,
          data: { label: 'User', activeRequests: 1, verifier: false },
        },
        {
          id: 'agent-a',
          type: 'agent',
          x: 280,
          y: 280,
          data: {
            agentName: 'Email Agent',
            credentials: 3,
            status: 'active',
          },
        },
        {
          id: 'agent-b',
          type: 'agent',
          x: 540,
          y: 280,
          data: {
            agentName: 'Calendar Agent',
            credentials: 2,
            status: 'active',
          },
        },
        {
          id: 'tool',
          type: 'client',
          x: 800,
          y: 280,
          data: {
            label: 'Gmail API',
            activeRequests: 1,
            verifier: false,
          },
        },
        {
          id: 'kms',
          type: 'kms',
          x: 280,
          y: 30,
          data: {
            attestedCount: 2,
            keysDistributed: 2,
            label: 'dstack-kms',
          },
        },
        {
          id: 'policy',
          type: 'policyContract',
          x: 540,
          y: 530,
          data: { osImages: 1, apps: 2 },
        },
        {
          id: 'log',
          type: 'signedArtifact',
          x: 800,
          y: 530,
          data: {
            label: 'Action Log',
            fields: [
              { k: 'tool calls', v: '12' },
              { k: 'last sig', v: '0x9c1a…' },
              { k: 'tamper', v: 'detected: 0' },
            ],
            tags: ['Sign RPC', 'per-call', 'compose-hash'],
          },
        },
      ],
      edges: [
        {
          id: 'e-user-agentA',
          source: 'user',
          target: 'agent-a',
          color: '#fb923c',
        },
        {
          id: 'e-agentA-agentB',
          source: 'agent-a',
          target: 'agent-b',
          color: '#fb923c',
        },
        {
          id: 'e-agentA-tool',
          source: 'agent-b',
          target: 'tool',
          color: '#9ca3af',
        },
        {
          id: 'e-agentA-kms',
          source: 'agent-a',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'telemetry',
        },
        {
          id: 'e-agentB-kms',
          source: 'agent-b',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'telemetry',
        },
        {
          id: 'e-kms-policy',
          source: 'kms',
          target: 'policy',
          color: '#fbbf24',
          sourceHandle: 'keys-out',
        },
        {
          id: 'e-agentA-log',
          source: 'agent-a',
          target: 'log',
          color: '#fbbf24',
          sourceHandle: 'telemetry',
        },
      ],
    },
    unprotected: {
      nodes: [
        {
          id: 'user',
          type: 'client',
          x: 30,
          y: 280,
          data: { label: 'User', activeRequests: 1, verifier: false },
        },
        {
          id: 'agent-a',
          type: 'agent',
          x: 280,
          y: 280,
          data: {
            agentName: 'Email Agent',
            credentials: 3,
            status: 'active',
          },
        },
        {
          id: 'agent-b',
          type: 'agent',
          x: 540,
          y: 280,
          data: {
            agentName: 'Calendar Agent',
            credentials: 2,
            status: 'active',
          },
        },
        {
          id: 'tool',
          type: 'client',
          x: 800,
          y: 280,
          data: {
            label: 'Gmail API',
            activeRequests: 1,
            verifier: false,
          },
        },
      ],
      edges: [
        {
          id: 'e-user-agentA',
          source: 'user',
          target: 'agent-a',
          color: '#fb923c',
        },
        {
          id: 'e-agentA-agentB',
          source: 'agent-a',
          target: 'agent-b',
          color: '#fb923c',
        },
        {
          id: 'e-agentA-tool',
          source: 'agent-b',
          target: 'tool',
          color: '#9ca3af',
        },
      ],
    },
  },
}

export default function AIAgentsCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
