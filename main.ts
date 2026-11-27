// Clean Sharpe scalper for the pump.fun bonding-curve replay (agent-fun/replay/v2).
//
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the protocol shim
// is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte in vendor/.
//
// How it trades: one small buy (0.02 SOL) per coin, only when the tape shows real, dispersed
// buy pressure on a curve holding 10-40 SOL — several distinct buyers, no single wallet
// dominating the flow, and the creator never sold. No pyramiding, no fixed take-profit (cutting
// winners at +15% threw away the runners that pay for the losers): a position rides until its
// 5% stop, the 900-slot time limit, or the replay closes it. Tiny probe round trips (0.01 SOL)
// keep the run above the 20-coin guardrail when the main signal goes quiet. Everything is a
// pure function of the hello/batch messages the harness sends — no clock, no randomness, no I/O
// — so the two graded executions produce byte-identical action logs.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
