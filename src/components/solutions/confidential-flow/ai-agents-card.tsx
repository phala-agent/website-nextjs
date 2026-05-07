import { ConfidentialAICard, type DemoData } from './_shared'

// Layout (flow coords):
//
//                ┌── Agent Computer CVM ─────────────────┐
//                │                                        │
//   [User] ─────►│ user-in                                │
//                │                                        │
//                │  [Daily]      [Vault]   [Channel]──┬──→ [Email]
//                │  [Personal]──→ Vault    │      ────┼──→ [Notion]
//                │  [Trading]                  ───────┼──→ [GitHub]
//                │                                ────┼──→ [MCP]
//                │                                ────┼──→ [Other]
//                └────────────────────────────────────┘
//
// Layout principles applied to every edge:
//   - Subagents → Vault: pick the closest VAULT side per agent.
//       daily (above)   → vault.target-top    (vertical south)
//       personal (same row) → vault.target    (horizontal east) ✓ clean
//       trading (below) → vault.target-bottom (vertical north)
//   - Subagents → Channel: 3 horizontal east lines (channel is tall, has
//     3 Y-aligned Left targets). Personal's east path would hit vault, so
//     personal uses Top→Top arch (over vault) instead.
//   - Channel → Apps: 5 lines fan from just 2 grouped Right handles
//     (out-upper for productivity tools, out-lower for external services).
//   - Apps stacked tight (no gap, touching) for a compact column.
const demo: DemoData = {
  id: 'ai-agents',
  label: 'AI Agents',
  title: 'Confidential AI Agents on dstack',
  subtitle:
    'Agent computer in a CVM · per-subagent sandboxes · sealed vault · scoped outbound channel',
  accentColor: 'phalaBlue',
  steps: [
    {
      // Step 1: only user→computer line lit. User and Computer cards active.
      id: 'attested-boot',
      title: 'Attested Boot — TDX Quote Verifies the Whole Computer',
      titleUnprotected: 'Standard Agent Hosted in the Cloud',
      description:
        'dstack-vmm boots the agent runtime as one TDX CVM. dstack-guest-agent emits a combined TDX quote covering MRTD + RTMR0–3 + GPU Confidential mode. The user fetches the quote via RA-TLS and runs dcap-qvl locally — the trust decision is client-side, anchored in Intel\'s TDX hardware root and DstackKms.sol on-chain. Phala Network is not asked to vouch for itself.',
      descriptionUnprotected:
        'A standard cloud process. The provider can read every prompt, swap binaries, or rewrite system prompts mid-run. There is no cryptographic proof of which code actually ran.',
      withConfidentialAI:
        'The trust root is Intel\'s TDX hardware signature, anchored on-chain — any client can verify without trusting Phala or the cloud operator.',
      withoutConfidentialAI:
        'A misconfigured host or compromised hypervisor invalidates everything else; nothing downstream can detect it.',
      activeEdges: ['e-user-comp'],
      activeEdgesUnprotected: ['e-user-comp'],
    },
    {
      // Step 2: + Daily-Vault edge → Daily Agent and Vault sandboxes light up.
      // Demonstrates compose-hash binding via the FIRST KMS unwrap.
      id: 'compose-hash-binding',
      title: 'Compose-Hash Binds Identity — KMS Releases the First Key',
      titleUnprotected: 'Permissions Live in App Code + IAM',
      description:
        'Every byte of the agent — orchestrator, subagent prompts, tool definitions — is pinned in the docker-compose. dstack hashes it into a compose-hash registered in DstackApp.sol. When Daily Agent calls GetAppKey over RA-TLS, dstack-kms verifies the compose-hash slice and runs HKDF(kms_root_pubkey, app_id, daily_compose_hash, sandbox_id) to derive the per-sandbox wrap key. Modify a single character → different hash → KMS refuses to unwrap.',
      descriptionUnprotected:
        'Permission boundaries live in app code and operator IAM. Hot-reloading config or patching deployments quietly widens scope; nothing on the wire ties behavior to reviewed code.',
      withConfidentialAI:
        'The compose-hash IS the agent. KMS, vault, and channel all gate on the same cryptographic identity — fail-closed if any byte changes.',
      withoutConfidentialAI:
        'Configuration drift, dependency swaps, and silent hot-reloads are normal — and unprovable.',
      activeEdges: ['e-user-comp', 'e-daily-vault'],
      activeEdgesUnprotected: ['e-user-comp'],
    },
    {
      // Step 3: + Personal-Vault and Trading-Vault → all 3 subagents lit,
      // demonstrating per-sandbox HKDF isolation.
      id: 'per-sandbox-isolation',
      title: 'Per-Sandbox Isolation — Independent Keys for Every Subagent',
      titleUnprotected: 'One Process Handles Every Task',
      description:
        'Personal and Trading authorize independently against their OWN compose-hash slices. The HKDF input includes a per-sandbox slice id, so each subagent gets a distinct wrap key — Personal cannot unwrap Trading\'s OAuth tokens, even though they share the outer CVM\'s hardware-protected memory boundary. Sandbox isolation is enforced by attested code, not operator IAM.',
      descriptionUnprotected:
        'One process handles every task. A bug in trading code leaks personal data; a prompt-injection in email calls the trading API. Tokens sit in shared env vars.',
      withConfidentialAI:
        'A breach in one subagent is bounded by its compose-hash slice. The same TDX quote that proves the outer CVM proves the inner partition.',
      withoutConfidentialAI:
        'Cross-task contamination is the default. There is no enforced scope between subagents because there are no subagents.',
      activeEdges: [
        'e-user-comp',
        'e-daily-vault',
        'e-personal-vault',
        'e-trading-vault',
      ],
      activeEdgesUnprotected: ['e-user-comp'],
    },
    {
      // Step 4: + 3 subagent→channel edges → Channel sandbox lights up.
      id: 'channel-relay',
      title: 'Channel Sandbox — RA-TLS Relay, Whitelist Enforced In-CVM',
      titleUnprotected: 'Direct HTTPS from Agent to Internet',
      description:
        'Outbound tool calls never leave a subagent directly. They flow into the Channel sandbox over the inner RA-TLS mesh — the same attestation primitive used between subagents and KMS. Channel verifies the caller\'s compose-hash slice against the on-chain whitelist in DstackApp.sol before forwarding. Daily can reach Email + Notion, Personal can reach Notion + GitHub, Trading can reach MCP + Other Agent — and nothing else.',
      descriptionUnprotected:
        'Each subagent (or the monolithic process) makes outbound HTTPS calls directly. No central enforcement; the same process holds every key.',
      withConfidentialAI:
        'Tool-call scope is part of attested code, not operator IAM. Routing decisions are auditable via signed channel logs (Sign-RPC).',
      withoutConfidentialAI:
        'Prompt-injection in any task can reach any API the runtime has ever loaded credentials for.',
      activeEdges: [
        'e-user-comp',
        'e-daily-vault',
        'e-personal-vault',
        'e-trading-vault',
        'e-daily-channel',
        'e-personal-channel',
        'e-trading-channel',
      ],
      activeEdgesUnprotected: ['e-user-comp'],
    },
    {
      // Step 5: + 5 channel→app edges → all external apps light up.
      id: 'bounded-outbound',
      title: 'Bounded Outbound — 5 Apps from 2 Whitelisted Exits',
      titleUnprotected: 'Unbounded Outbound to Anywhere',
      description:
        'Channel forwards each request to its whitelisted destination over RA-TLS. The 5 outbound lines emerge from just 2 grouped exits on the channel — productivity tools (Email, Notion, GitHub) and external services (MCP Server, Other Agent). Compose-hash IS the scope: widening permissions to a new tool requires shipping a new build and registering its hash on-chain. No runtime path widens privilege — not even host root.',
      descriptionUnprotected:
        'Outbound traffic is whatever the agent decides to send. There is no enforced whitelist, no audit trail, no on-chain proof of which APIs were called with which keys.',
      withConfidentialAI:
        'The whitelist is a property of the recipe, not the operator. Revocation is on-chain and instant — drop a route, and the next compose-hash slice fails closed globally.',
      withoutConfidentialAI:
        'Honor-system outbound. "Prove the agent never called X" gets "we promise it didn\'t."',
      activeEdges: [
        'e-user-comp',
        'e-daily-vault',
        'e-personal-vault',
        'e-trading-vault',
        'e-daily-channel',
        'e-personal-channel',
        'e-trading-channel',
        'e-channel-email',
        'e-channel-notion',
        'e-channel-github',
        'e-channel-mcp',
        'e-channel-other',
      ],
      activeEdgesUnprotected: [
        'e-user-comp',
        'e-channel-email',
        'e-channel-notion',
        'e-channel-github',
        'e-channel-mcp',
        'e-channel-other',
      ],
    },
  ],
  graph: {
    protected: {
      // Computer is FIRST so RF renders it behind inner sandbox cards.
      nodes: [
        {
          // Computer outer CVM. y=80, h=600 → spans 80-680.
          //   header bar 80-110, footer 662-680, body 110-662.
          // Width 580 → spans 220-800.
          id: 'computer',
          type: 'computer',
          x: 220,
          y: 80,
          data: {
            label: 'Agent Computer',
            composeHash: '0xa1b2…',
            footer: 'attested · per-sandbox keys · scoped channel',
            width: 580,
            height: 600,
            handles: [
              // user-in: Left, topPx=240 → flow-y 320. Aligns with
              // user.right at user.y=276 + 44 = 320.
              { id: 'user-in', kind: 'target', side: 'left', topPx: 240 },
            ],
          },
        },

        // Outside-left: user. user.right (top-44) at y=320 → user.y=276.
        {
          id: 'user',
          type: 'client',
          x: 30,
          y: 276,
          data: { label: 'User', activeRequests: 1, verifier: false },
        },

        // Inside computer: 3 subagent sandboxes stacked on the LEFT side.
        //   daily.y=130    → handle y=174
        //   personal.y=300 → handle y=344
        //   trading.y=470  → handle y=514
        {
          id: 'daily-agent',
          type: 'agent',
          x: 250,
          y: 130,
          data: {
            agentName: 'Daily Agent',
            credentials: 2,
            status: 'active',
            sandbox: true,
          },
        },
        {
          id: 'personal-agent',
          type: 'agent',
          x: 250,
          y: 300,
          data: {
            agentName: 'Personal Agent',
            credentials: 2,
            status: 'active',
            sandbox: true,
          },
        },
        {
          id: 'trading-agent',
          type: 'agent',
          x: 250,
          y: 470,
          data: {
            agentName: 'Trading Agent',
            credentials: 2,
            status: 'idle',
            sandbox: true,
          },
        },

        // Inside computer: VAULT and CHANNEL stacked vertically (same x).
        //   Vault   (top)    y=130 → aligns with daily for clean east ✓
        //   Channel (bottom) y=300 → aligns with personal for clean east ✓
        // Trading (y=470) reaches both via Top/Bottom routing.
        {
          id: 'vault',
          type: 'vault',
          x: 440,
          y: 130,
          data: {
            label: 'Vault',
            keys: 7,
            dbSize: '34 MB',
            sandbox: true,
          },
        },
        {
          id: 'channel',
          type: 'channel',
          x: 440,
          y: 300,
          data: {
            label: 'Channel',
            outbound: '5 services',
          },
        },

        // Outside-right: 5 external apps stacked CLOSE (95px step, ClientNode
        // h=90 → 5px gap between cards — visually grouped as a tight column).
        // Apps fan from channel's 2 grouped Right handles:
        //   out-upper (y=309, top-9px on channel) → email + notion + github
        //     notion (handle y=309) is exactly aligned → straight east ✓
        //     email (handle y=214) and github (handle y=404) symmetric ±95
        //   out-lower (y=420, top-120px on channel) → mcp + other-agent
        //     mcp (handle y=499) diagonal SE 79; other (handle y=594) longer.
        {
          id: 'email',
          type: 'client',
          x: 840,
          y: 170,
          data: { label: 'Email API', activeRequests: 1, verifier: false },
        },
        {
          id: 'notion',
          type: 'client',
          x: 840,
          y: 265,
          data: { label: 'Notion API', activeRequests: 1, verifier: false },
        },
        {
          id: 'github',
          type: 'client',
          x: 840,
          y: 360,
          data: { label: 'GitHub API', activeRequests: 1, verifier: false },
        },
        {
          id: 'mcp',
          type: 'client',
          x: 840,
          y: 455,
          data: { label: 'MCP Server', activeRequests: 1, verifier: false },
        },
        {
          id: 'other-agent',
          type: 'client',
          x: 840,
          y: 550,
          data: { label: 'Other Agent', activeRequests: 1, verifier: false },
        },
      ],
      edges: [
        // === Boundary: user ↔ computer ===
        // user.right (320) → computer.user-in (320). Clean east horizontal.
        {
          id: 'e-user-comp',
          source: 'user',
          target: 'computer',
          color: '#5c6059',
          targetHandle: 'user-in',
        },

        // === Inside boundary: subagents → vault (best-distance per agent) ===
        // Vault is at y=130 (TOP), aligned with daily.
        //   daily (same row, y=174)  → vault.target (Left)         clean east ✓
        //   personal (below vault)   → vault.target-bottom (Bottom) short north L
        //   trading (far below)      → vault.target (Left)         long vertical in 10px gap
        {
          id: 'e-daily-vault',
          source: 'daily-agent',
          target: 'vault',
          color: '#aabbff',
        },
        {
          id: 'e-personal-vault',
          source: 'personal-agent',
          target: 'vault',
          color: '#aabbff',
          sourceHandle: 'telemetry',
          targetHandle: 'target-bottom',
        },
        {
          id: 'e-trading-vault',
          source: 'trading-agent',
          target: 'vault',
          color: '#aabbff',
        },

        // === Inside boundary: subagents → channel (best-distance per agent) ===
        // Channel is at y=300 (MIDDLE), aligned with personal.
        //   daily (above channel)   → channel.target-top (Top)     short south L from audit-out
        //   personal (same row)     → channel.target (Left)        clean east ✓
        //   trading (below channel) → channel.target-bottom (Bottom) short north L from telemetry
        {
          id: 'e-daily-channel',
          source: 'daily-agent',
          target: 'channel',
          color: '#aabbff',
          sourceHandle: 'audit-out',
          targetHandle: 'target-top',
        },
        {
          id: 'e-personal-channel',
          source: 'personal-agent',
          target: 'channel',
          color: '#aabbff',
        },
        {
          id: 'e-trading-channel',
          source: 'trading-agent',
          target: 'channel',
          color: '#aabbff',
          sourceHandle: 'telemetry',
          targetHandle: 'target-bottom',
        },

        // === Boundary: channel → 5 external apps (2 grouped exits) ===
        // out-upper (channel Right top-9 → flow-y 309) feeds productivity tools.
        {
          // out-upper (309) → email (214). Diagonal NE 95px.
          id: 'e-channel-email',
          source: 'channel',
          target: 'email',
          color: '#8b9fe0',
          sourceHandle: 'out-upper',
        },
        {
          // out-upper (309) → notion (309). Clean east horizontal ✓
          id: 'e-channel-notion',
          source: 'channel',
          target: 'notion',
          color: '#8b9fe0',
          sourceHandle: 'out-upper',
        },
        {
          // out-upper (309) → github (404). Diagonal SE 95px.
          id: 'e-channel-github',
          source: 'channel',
          target: 'github',
          color: '#8b9fe0',
          sourceHandle: 'out-upper',
        },
        // out-lower (channel Right top-120 → flow-y 420) feeds external services.
        {
          // out-lower (420) → mcp (499). Diagonal SE 79px.
          id: 'e-channel-mcp',
          source: 'channel',
          target: 'mcp',
          color: '#8b9fe0',
          sourceHandle: 'out-lower',
        },
        {
          // out-lower (420) → other-agent (594). Diagonal SE 174px.
          id: 'e-channel-other',
          source: 'channel',
          target: 'other-agent',
          color: '#8b9fe0',
          sourceHandle: 'out-lower',
        },
      ],
    },
    unprotected: {
      // Without confidential AI: no computer CVM, no per-subagent
      // sandboxes, no vault, no channel — one monolithic agent process
      // talks to every external service in plaintext.
      nodes: [
        {
          id: 'user',
          type: 'client',
          x: 30,
          y: 320,
          data: { label: 'User', activeRequests: 1, verifier: false },
        },
        {
          id: 'computer',
          type: 'agent',
          x: 280,
          y: 320,
          data: {
            agentName: 'Agent Process',
            credentials: 6,
            status: 'active',
          },
        },
        {
          id: 'email',
          type: 'client',
          x: 600,
          y: 100,
          data: { label: 'Email API', activeRequests: 1, verifier: false },
        },
        {
          id: 'notion',
          type: 'client',
          x: 600,
          y: 220,
          data: { label: 'Notion API', activeRequests: 1, verifier: false },
        },
        {
          id: 'github',
          type: 'client',
          x: 600,
          y: 340,
          data: { label: 'GitHub API', activeRequests: 1, verifier: false },
        },
        {
          id: 'mcp',
          type: 'client',
          x: 600,
          y: 460,
          data: { label: 'MCP Server', activeRequests: 1, verifier: false },
        },
        {
          id: 'other-agent',
          type: 'client',
          x: 600,
          y: 580,
          data: { label: 'Other Agent', activeRequests: 1, verifier: false },
        },
      ],
      edges: [
        {
          id: 'e-user-comp',
          source: 'user',
          target: 'computer',
          color: '#5c6059',
        },
        {
          id: 'e-channel-email',
          source: 'computer',
          target: 'email',
          color: '#5c6059',
        },
        {
          id: 'e-channel-notion',
          source: 'computer',
          target: 'notion',
          color: '#5c6059',
        },
        {
          id: 'e-channel-github',
          source: 'computer',
          target: 'github',
          color: '#5c6059',
        },
        {
          id: 'e-channel-mcp',
          source: 'computer',
          target: 'mcp',
          color: '#5c6059',
        },
        {
          id: 'e-channel-other',
          source: 'computer',
          target: 'other-agent',
          color: '#5c6059',
        },
      ],
    },
  },
}

export default function AIAgentsCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
