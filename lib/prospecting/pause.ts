// ============================================================================
// PROSPECTING PAUSED — 2026-08-01. DO NOT RE-ENABLE WITHOUT READING THIS.
//
// Resend's Acceptable Use Policy (resend.com/legal/acceptable-use), verbatim:
//   "You are prohibited from sending unsolicited messages of any kind,
//    including cold outreach, purchased lists, or scraped contact data."
//   "All mail must be sent to recipients who have explicitly opted in..."
//
// Prospecting's leads come from Google Places search -- no opt-in exists.
// That's a direct, unambiguous ToS violation on the SAME Resend account that
// also sends proposals, review requests, and weekly client reports. Resend's
// ToS permits immediate suspension without notice, "for any reason
// whatsoever" -- a suspension triggered by prospecting traffic would take
// down that legitimate traffic too.
//
// Single source of truth, checked at all four entry points that can spend
// money, mutate lead state, or ping Telegram:
//   - lib/prospecting/sendOutreach.ts -- blocks the actual send
//   - app/api/prospecting/batches/route.ts -- blocks creating new batches
//     (the only place Places API spend happens before the tick runner)
//   - lib/prospecting/runner.ts (runTick) -- blocks advancing any lead,
//     whether driven by the browser poll loop or the cron wrapper; also
//     blocks the "BATCH READY FOR REVIEW" Telegram ping that otherwise
//     fires when a batch's last lead finishes
//   - app/api/cron/prospecting-digest/route.ts -- blocks the "AUTO-QUEUE
//     DIGEST" Telegram ping for auto_queued leads that can't be approved
//
// Batches already 'running' when this flag flips to true stay 'running' --
// runTick returns before touching them, so their leads sit exactly where
// they were. Flipping it back to false lets those batches resume from
// wherever they stopped, including firing BATCH READY FOR REVIEW once they
// finish -- that's expected, not a bug to fix at re-enable time.
//
// Re-enabling this requires moving prospecting sends to infrastructure built
// for cold outreach (e.g. Instantly, Smartlead) -- NOT just flipping this
// flag back. Proposals/reviews/reports are unaffected; they live in separate
// FROM constants in app/api/send-proposal/route.ts and
// app/api/reviews/request/route.ts.
// ============================================================================
export const PROSPECTING_PAUSED = true;
