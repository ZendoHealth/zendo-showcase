/**
 * Illustrative Relay handoff parser.
 *
 * A production Relay reads the fleet channel, matches one handoff line,
 * looks the target up in a private registry, and POSTs to that bot's webhook.
 * Tokens and the registry stay in a secret store. This file only parses.
 */

const HANDOFF = /^handoff:\s+([A-Za-z][A-Za-z0-9-]{0,32})\s+\(([A-Z][A-Z0-9]{0,6})\)$/
const SIGNATURE = /^\*\[([A-Za-z][A-Za-z0-9 ]{0,32})\]\*$/

const BLOCK_LABELS = ['GOAL', 'DECIDED', 'REJECTED', 'SOURCE', 'NEEDS YOU', 'NEXT']

/**
 * @param {string} text
 * @returns {{
 *   ok: true,
 *   targetName: string,
 *   targetCode: string,
 *   signature: string,
 *   block: Record<string, string>
 * } | { ok: false, reason: string }}
 */
export function parseHandoff(text) {
  const lines = String(text || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)

  const first = lines[0] || ''
  const match = HANDOFF.exec(first)
  if (!match) return { ok: false, reason: 'malformed' }

  const signatureMatch = SIGNATURE.exec(lines[1] || '')
  if (!signatureMatch) return { ok: false, reason: 'missing-signature' }

  const block = {}
  for (const line of lines.slice(2)) {
    if (/^handoff:/i.test(line)) return { ok: false, reason: 'extra-handoff' }
    const splitAt = line.indexOf(':')
    if (splitAt < 1) return { ok: false, reason: 'bad-block' }
    const label = line.slice(0, splitAt).trim()
    if (!BLOCK_LABELS.includes(label)) return { ok: false, reason: 'bad-block' }
    block[label] = line.slice(splitAt + 1).trim()
  }

  for (const label of BLOCK_LABELS) {
    if (!block[label]) return { ok: false, reason: 'incomplete-block' }
  }

  return {
    ok: true,
    targetName: match[1],
    targetCode: match[2],
    signature: signatureMatch[1],
    block,
  }
}
