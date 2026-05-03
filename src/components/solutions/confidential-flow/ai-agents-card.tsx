import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'ai-agents',
  label: 'AI Agents',
  title: 'Confidential AI Agents on dstack',
  subtitle:
    'Mutual RA-TLS between agent CVMs · compose-hash IS the scope · signed action log',
  accentColor: 'orange',
  steps: [
    {
      id: 'attested-launch',
      title: 'Attested Launch + Sealed Credentials',
      titleUnprotected: 'Agent Deployed by Provider',
      description:
        'User deploys Agent A. dstack-vmm boots its CVM and dstack-guest-agent generates a TDX quote covering the compose-hash — which includes the system prompt, the model digest, and the tool list, because they all live in the docker-compose. The user previously sealed their OAuth tokens against this exact compose-hash. dstack-kms releases the wrap key only after the quote matches. A single-character change to the system prompt → different compose-hash → no credentials.',
      descriptionUnprotected:
        'The agent boots on standard cloud infrastructure. The provider manages what code runs. There is no independent verification that the agent binary, system prompt, or tool list haven’t been modified or replaced.',
      withConfidentialAI:
        'Attestation binds the agent’s identity to its exact compose-hash, including the system prompt and the tool list. Modify any of them and the hash changes; the credentials no longer unwrap. Sealing creates the link between the user’s consent and the running build.',
      withoutConfidentialAI:
        'A compromised host could swap the agent binary or rewrite the system prompt while reporting the original. There is no signal to the user that anything has changed.',
      activeEdges: ['e-user-agentA', 'e-agentA-kms'],
      activeEdgesUnprotected: ['e-user-agentA'],
    },
    {
      id: 'mutual-ratls',
      title: 'Cross-Agent Mutual RA-TLS',
      titleUnprotected: 'Agent-to-Agent API Calls',
      description:
        'Agent A delegates a calendar lookup to Agent B. The RA-TLS handshake binds each side: each cert embeds a fresh TDX quote. Both sides run dcap-qvl on the peer and then ask DstackApp.sol whether the peer’s compose-hash is in the allowed-delegates whitelist for this operation. A compromised host cannot stand in for Agent B because it cannot produce a valid live quote.',
      descriptionUnprotected:
        'Agent A authenticates to Agent B with a shared API key over standard TLS. Whoever holds the key can impersonate Agent A; whoever runs Agent B’s host can impersonate Agent B. There is no cryptographic verification of what code the peer agent is actually running.',
      withConfidentialAI:
        'Mutual RA-TLS makes impersonation cryptographically impossible — every cross-agent call re-verifies the peer’s live TDX quote. Network identity and shared secrets are no longer load-bearing.',
      withoutConfidentialAI:
        'A compromised agent runtime can intercept delegated subtasks, exfiltrate the user’s data, return plausible-looking results, and never be detected.',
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
        'Tools, credentials, system prompt, model digest — every behavioral knob — live inside the docker-compose. The compose-hash is the agent’s on-chain identity in DstackApp.sol. To widen scope (add a new tool, a new credential, a new outbound endpoint), the developer ships a new build, computes a new compose-hash, and re-registers on-chain. There is no runtime config path that widens privilege; even host root cannot grant the agent something the compose-hash didn’t already authorize.',
      descriptionUnprotected:
        'Agent permissions are enforced by application code and IAM policies. Privileged operators can patch the policy, swap the binary, or hot-reload config to widen scope without anyone noticing.',
      withConfidentialAI:
        'Permission is identity. Every tool the agent could invoke, every credential it could use, every endpoint it could reach is baked into the attested build. Configuration-as-code-as-attestation.',
      withoutConfidentialAI:
        'Software-only permission enforcement. A compromised dependency, a privileged operator, or a hot-reload bug all bypass the rate limits and access scopes that look firm in production runbooks.',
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
        'Agent A calls Gmail. The OAuth token leaves the CVM only embedded in the outbound TLS handshake to Google — it never sits in plaintext anywhere a host process can read. Gmail is *outside* the trust boundary, but the agent’s ability to misuse the credential is upper-bounded by the on-chain compose-hash whitelist (this exact build is allowed Gmail.readonly only) and recorded in the signed action log.',
      descriptionUnprotected:
        'OAuth tokens live in environment variables or secret-manager fetches that any host-side process can read. The agent’s outbound calls are bounded only by what the application code chose to limit — bypassed easily.',
      withConfidentialAI:
        'External services like Gmail are outside dstack’s trust boundary, but the agent’s *behavior* against them is bounded by attested code. The user sees: which tools, which scopes, signed by whom.',
      withoutConfidentialAI:
        'Credentials in plaintext memory or secret managers. A compromised host exposes every API key, OAuth token, and service account the agent ever used.',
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
        'Every tool call — recipient, payload hash, timestamp, signing peer’s compose-hash — is appended inside the CVM and signed with the per-app key via dstack-guest-agent’s Sign RPC. Operators see only signed log shards. Tampering breaks the signature chain. A compliance question like "did this agent ever email a non-employee?" gets a cryptographic answer; "did this delegate ever run a non-whitelisted tool?" the same. (Sign RPC is shipped today; the action-log schema is what your agent app composes on top.)',
      descriptionUnprotected:
        'Logs land in the provider’s standard logging system. There is no cryptographic guarantee they are complete, that the agent followed its policies, or that operators didn’t tamper with the record after the fact.',
      withConfidentialAI:
        'Signed shards turn agent compliance into a math problem. Auditors verify the chain without trusting Phala, the operator, or the developer.',
      withoutConfidentialAI:
        'Honor-system logging. A regulator who asks "prove the agent never did X" gets "we promise it didn’t."',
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
