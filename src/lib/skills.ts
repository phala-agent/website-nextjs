/**
 * Phala-cloud "vibe-code" skill URLs.
 *
 * Source skills live at github.com/Phala-Network/phala-cloud/tree/main/skills.
 * Marketing pages embed 2-3 line prompts that point users' AI coding agents
 * (Claude Code, Cursor, Codex) at these raw URLs to scaffold + deploy + verify
 * a Phala Cloud project end-to-end.
 *
 * Once the skills PR is merged, the `main` URLs below resolve. Until then they
 * 404 — switch the branch segment to `feat/phala-cli-task-skills` for staging.
 */

const SKILLS_BASE =
  'https://raw.githubusercontent.com/Phala-Network/phala-cloud/main/skills'

export const SKILL_URLS = {
  cliQuickstart: `${SKILLS_BASE}/phala-cli/SKILL.md`,
  agentDeploy: `${SKILLS_BASE}/usecase/agent-deploy.md`,
  gpuVllmDeploy: `${SKILLS_BASE}/usecase/gpu-vllm-deploy.md`,
  inferenceCall: `${SKILLS_BASE}/usecase/inference-call.md`,
  trainingRun: `${SKILLS_BASE}/usecase/training-run.md`,
  dataCoanalysis: `${SKILLS_BASE}/usecase/data-coanalysis.md`,
  gpuTeeCustom: `${SKILLS_BASE}/usecase/gpu-tee-custom.md`,
  dstackSelfHost: `${SKILLS_BASE}/usecase/dstack-self-host.md`,
  cloudMigration: `${SKILLS_BASE}/usecase/cloud-migration.md`,
  verifyAttestation: `${SKILLS_BASE}/usecase/verify-attestation.md`,
} as const

/** Compose a 2-3 line "Set up X. Fetch <url>. Confirm with <cmd>." prompt. */
export function vibePrompt({
  goal,
  skillUrl,
  confirm = 'phala cvms attestation <cvm-id>',
}: {
  goal: string
  skillUrl: string
  confirm?: string
}): string {
  return `${goal} Fetch ${skillUrl} and follow the steps. Confirm with \`${confirm}\`.`
}

// ─── Pre-composed prompts per page ──────────────────────────────────────

export const AGENT_DEPLOY_PROMPT = vibePrompt({
  goal: 'Set up a confidential AI agent on Phala Cloud.',
  skillUrl: SKILL_URLS.agentDeploy,
})

export const DATA_COANALYSIS_PROMPT = vibePrompt({
  goal: 'Set up a multi-party confidential cohort analysis on Phala Cloud.',
  skillUrl: SKILL_URLS.dataCoanalysis,
})

export const TRAINING_RUN_PROMPT = vibePrompt({
  goal: 'Run a private training / fine-tuning job on Phala Cloud GPU TEE.',
  skillUrl: SKILL_URLS.trainingRun,
})

export const GPU_VLLM_PROMPT = vibePrompt({
  goal: 'Self-host an OpenAI-compatible LLM (vLLM) on Phala Cloud GPU TEE.',
  skillUrl: SKILL_URLS.gpuVllmDeploy,
})

export const INFERENCE_CALL_PROMPT = vibePrompt({
  goal: 'Call the hosted Phala Confidential AI API from your code.',
  skillUrl: SKILL_URLS.inferenceCall,
  confirm: 'curl https://api.redpill.ai/v1/chat/completions',
})

export const GPU_TEE_CUSTOM_PROMPT = vibePrompt({
  goal: 'Deploy a custom workload to Phala Cloud GPU TEE.',
  skillUrl: SKILL_URLS.gpuTeeCustom,
})

export const DSTACK_SELF_HOST_PROMPT = vibePrompt({
  goal: 'Self-host the dstack control plane on your own bare-metal TDX hardware.',
  skillUrl: SKILL_URLS.dstackSelfHost,
})

export const CLOUD_MIGRATION_PROMPT = vibePrompt({
  goal: 'Migrate my confidential workload from AWS Nitro / GCP CC VM / Tinfoil to Phala Cloud.',
  skillUrl: SKILL_URLS.cloudMigration,
})

export const CLI_QUICKSTART_PROMPT = vibePrompt({
  goal: 'Deploy a Docker Compose app to Phala Cloud as a confidential VM.',
  skillUrl: SKILL_URLS.cliQuickstart,
})

export const VERIFY_ATTESTATION_PROMPT = vibePrompt({
  goal: 'Verify a Phala Cloud TEE attestation end-to-end.',
  skillUrl: SKILL_URLS.verifyAttestation,
  confirm: 'phala cvms attestation <cvm-id> --json',
})
