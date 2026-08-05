/**
 * Client-safe Notion tag helpers.
 *
 * Keep this module free of server-only imports (env, Notion client, etc).
 * Client components may import from here; never from `@/lib/notion-client`.
 */

/** CMS-only multi_select tags; strip before public display. */
export const INTERNAL_TAGS = ['Pinned', 'Pin'] as const

/** Primary pin tag used in Notion query filters. */
export const PINNED_TAG = INTERNAL_TAGS[0]

export function isInternalTag(tag: string): boolean {
  return (INTERNAL_TAGS as readonly string[]).includes(tag)
}

export function withoutInternalTags(tags: readonly string[]): string[] {
  return tags.filter((tag) => !isInternalTag(tag))
}
