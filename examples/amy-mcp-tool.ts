/**
 * Illustrative MCP tool registration for an admin server.
 *
 * Rewritten for this showcase so it stands alone. It does not open a network
 * connection, read credentials, or return directory data. A production server
 * would register tools on the MCP SDK and enforce the same redaction rules:
 * counts, statuses, and opaque ids only.
 */

export type ToolResult = {
  content: Array<{ type: 'text'; text: string }>
}

export type ToolHandler = (input: Readonly<Record<string, unknown>>) => Promise<ToolResult>

export type ToolDef = {
  name: string
  title: string
  description: string
  handler: ToolHandler
}

const tools: ToolDef[] = []

export function registerTool(def: ToolDef): void {
  tools.push(def)
}

export function listTools(): readonly ToolDef[] {
  return tools
}

function jsonResult(value: unknown): ToolResult {
  return { content: [{ type: 'text', text: JSON.stringify(value) }] }
}

type Caller = { role: 'bot' | 'staff'; service: 'admin-mcp' }

function currentCaller(): Caller {
  return { role: 'bot', service: 'admin-mcp' }
}

registerTool({
  name: 'admin_whoami',
  title: 'Who am I',
  description: 'Caller role on the admin MCP server. No directory fields.',
  handler: async () => jsonResult({ ok: true, ...currentCaller() }),
})

registerTool({
  name: 'admin_pipeline_counts',
  title: 'Pipeline counts',
  description:
    'Inquiry pipeline counts for a week grain. Never names, contact fields, notes, or member ids.',
  handler: async (input) => {
    const grain = input.grain === 'last_week' ? 'last_week' : 'this_week'
    return jsonResult({
      ok: true,
      grain,
      counts: { open: 0, won: 0, lost: 0 },
    })
  },
})

registerTool({
  name: 'admin_propose_status',
  title: 'Propose a status change',
  description:
    'Dry-run by default. Commits only when dryRun is false and the idempotency key is new. Returns ids, never names.',
  handler: async (input) => {
    const key = typeof input.idempotencyKey === 'string' ? input.idempotencyKey : ''
    const dryRun = input.dryRun !== false
    if (key.length < 8 || key.length > 80) {
      return jsonResult({ ok: false, code: 'bad_key' })
    }
    return jsonResult({
      ok: true,
      dryRun,
      proposalRef: 'proposal_example',
      status: dryRun ? 'validated' : 'proposed',
    })
  },
})
