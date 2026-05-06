import {
  AttestedLaunch,
  BoundedOutbound,
  Handshake,
  SignedLog,
  Vault,
} from '@/components/product/pipeline-icons'
import { PipelineVisual } from '@/components/product/solution-blocks'

const STEPS = [
  {
    n: '01',
    title: 'Attested launch',
    body: 'dstack-vmm boots the agent CVM. The TDX quote covers the full compose-hash — including system prompt, model digest, and tool list (all in the docker-compose).',
    icon: <AttestedLaunch />,
  },
  {
    n: '02',
    title: 'Sealed credentials',
    body: 'User previously sealed OAuth tokens against this exact compose-hash. dstack-kms releases the wrap key only after the quote matches. No host process ever sees plaintext.',
    icon: <Vault />,
  },
  {
    n: '03',
    title: 'Mutual RA-TLS',
    body: 'When Agent A delegates to Agent B, each cert embeds a fresh TDX quote. Both sides run dcap-qvl on the peer and check DstackApp.sol for the allowed-delegates whitelist.',
    icon: <Handshake />,
  },
  {
    n: '04',
    title: 'Bounded outbound',
    body: 'External tool (Gmail, Stripe, etc.) is outside the trust boundary. The OAuth token leaves only inside the outbound TLS handshake, scope upper-bounded by compose-hash.',
    icon: <BoundedOutbound />,
  },
  {
    n: '05',
    title: 'Signed action log',
    body: 'Every tool call is appended inside the CVM and signed via Sign RPC. Tamper breaks the chain. Auditors verify without trusting Phala or the operator.',
    icon: <SignedLog />,
  },
]

export function AgentsArchitecture() {
  return (
    <PipelineVisual
      eyebrow="permission as identity · scope as compose-hash"
      title="Permission is identity. Identity is the compose-hash."
      subtitle="On dstack, an agent’s tool list and credential scope can’t drift from what its build authorizes — there’s no runtime path that widens privilege."
      steps={STEPS}
    />
  )
}
