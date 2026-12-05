/**
 * Illustrative close watchdog.
 *
 * A production scheduler runs a daily job in the practice timezone. That job
 * calls this decision and writes a status row. The books sync is a different
 * job. This module only answers whether a snapshot is fresh.
 *
 * No network. No credentials. No amounts.
 */

export const MAX_AGE_MS = 36 * 60 * 60 * 1000

/**
 * @param {{ asOf?: string } | null | undefined} snapshot
 * @param {number} nowMs
 * @returns {{ stale: boolean, reason: string, ageMs: number | null }}
 */
export function assessCloseSnapshot(snapshot, nowMs) {
  if (!snapshot || typeof snapshot.asOf !== 'string') {
    return { stale: true, reason: 'missing', ageMs: null }
  }
  const asOf = Date.parse(snapshot.asOf)
  if (Number.isNaN(asOf)) {
    return { stale: true, reason: 'bad-date', ageMs: null }
  }
  const ageMs = nowMs - asOf
  if (ageMs < 0) {
    return { stale: true, reason: 'future', ageMs }
  }
  if (ageMs > MAX_AGE_MS) {
    return { stale: true, reason: 'aged', ageMs }
  }
  return { stale: false, reason: 'fresh', ageMs }
}

/**
 * @param {{ asOf?: string } | null | undefined} snapshot
 * @param {number} nowMs
 */
export function watchStatus(snapshot, nowMs) {
  const assessment = assessCloseSnapshot(snapshot, nowMs)
  return {
    job: 'close-watch',
    stale: assessment.stale,
    reason: assessment.reason,
    checkedAt: new Date(nowMs).toISOString(),
  }
}
