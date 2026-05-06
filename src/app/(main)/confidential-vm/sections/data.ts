import { Cloud, Cpu, KeyRound, Lock, Package, Shield } from 'lucide-react'

export const HERO_DEPLOY_COMMAND =
  'phala deploy -c docker-compose.yml -n ai-agent'
export const HERO_VERIFY_COMMAND = 'phala cvms attestation ai-agent --json'
export const DSTACK_CLOUD_URL = 'https://github.com/Phala-Network/dstack-cloud'

export const DEPLOYMENT_STEPS = [
  {
    id: 'compose',
    title: 'Bring your compose file',
    description:
      'Use the Docker Compose file you already ship with: images, ports, volumes, private registries, and multi-service apps.',
    link: 'https://docs.phala.com/phala-cloud/cvm/create-with-docker-compose',
    code: `# Build your Docker image
docker build -t myapp:latest .

# Deploy to a confidential VM
phala deploy -c docker-compose.yml -n ai-agent`,
  },
  {
    id: 'secrets',
    title: 'Seal secrets before upload',
    description:
      'Encrypted secrets are encrypted locally before they are sent to Phala Cloud. Only the CVM TEE can decrypt them at boot.',
    link: 'https://docs.phala.com/phala-cloud/cvm/set-secure-environment-variables',
    code: `# Pass secrets at deploy time
phala deploy -c docker-compose.yml -n ai-agent \\
  -e OPENAI_API_KEY=sk-... \\
  -e DATABASE_URL=postgres://...

✓ secrets encrypted locally
✓ plaintext never reaches Phala Cloud
✓ CVM decrypts inside TEE at boot`,
  },
  {
    id: 'attestation',
    title: 'Return proof for users and agents',
    description:
      'Attestation proves genuine TEE hardware, expected runtime state, and the exact app configuration that ran.',
    link: 'https://docs.phala.com/phala-cloud/attestation/overview',
    code: `# Inspect the CVM attestation
phala cvms attestation ai-agent --json

{
  "hardware": "Intel TDX",
  "compose_hash": "8df2...ad91",
  "app_id": "0x530f...7bd8",
  "verified": true
}`,
  },
]

export const BENEFITS = [
  {
    title: 'Private runtime memory',
    description:
      'TEE hardware protects workload memory from the host, operator, and cloud layer.',
    icon: Lock,
  },
  {
    title: 'Existing Docker workflow',
    description:
      'Bring Docker Compose, ports, volumes, environment variables, and private registries.',
    icon: Package,
  },
  {
    title: 'Encrypted secrets',
    description:
      'Secrets are encrypted client-side and decrypted only by the CVM TEE at boot.',
    icon: KeyRound,
  },
  {
    title: 'Attestation proof',
    description:
      'Verify the hardware quote, runtime measurements, and compose hash.',
    icon: Shield,
  },
  {
    title: 'Cloud operations',
    description:
      'Public HTTPS endpoints, logs, updates, lifecycle controls, SDKs, and Terraform.',
    icon: Cloud,
  },
  {
    title: 'CPU and GPU TEEs',
    description:
      'One confidentiality story for agent services, APIs, inference workers, and GPU jobs.',
    icon: Cpu,
  },
]

export const CHAIN_CHIPS = [
  '/dna-chips/nvidia-h100.png',
  '/dna-chips/nvidia-h200.png',
  '/dna-chips/nvidia-b300.png',
  '/dna-chips/amd-instinct.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/amd-epyc.png',
  '/dna-chips/google-tpu.png',
  '/dna-chips/apple-m4.png',
]

export const FAQ_QUESTIONS = [
  {
    question: "What's the difference between Intel TDX and NVIDIA GPU TEE?",
    answer:
      'Intel TDX provides VM-level CPU isolation while NVIDIA GPU TEE offers hardware-secured GPU memory and compute for AI workloads.',
  },
  {
    question: 'Do I need to modify my Docker containers for TEE deployment?',
    answer:
      'No modifications needed. Your existing containers work as-is with automatic TEE security applied at infrastructure level.',
  },
  {
    question: 'How do I verify my application is running in genuine TEE?',
    answer:
      'Use attestation endpoints to get cryptographic reports signed by Intel/NVIDIA hardware proving TEE genuineness and code integrity.',
  },
  {
    question: "What's the performance impact of memory encryption?",
    answer:
      'CPU workloads see 2-5% overhead, GPU AI/ML workloads see 5-7% overhead while maintaining hardware acceleration.',
  },
  {
    question: 'Can Phala operators access my running containers?',
    answer:
      'No. TEE hardware prevents any external access including from operators, cloud providers, or system administrators.',
  },
  {
    question: 'How does environment variable encryption work?',
    answer:
      'Variables are encrypted with TEE public keys during deployment. Only your running TEE instance can decrypt them.',
  },
  {
    question: 'What compliance standards does this meet?',
    answer:
      'SOC 2 Type I certified and HIPAA compliant, with ISO 27001 in progress. Supports GDPR and FedRAMP requirements with hardware-backed security guarantees and audit trails.',
  },
  {
    question: 'How do I debug applications running in TEE?',
    answer:
      'Standard debugging tools work through encrypted channels. Remote debugging, logging, and profiling maintain security.',
  },
]
