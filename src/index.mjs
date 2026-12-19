import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const core = require('./pricing-core.js');

export const {
  TK_PRICING_CORE_VERSION,
  tkStaleLevel,
  tkStartingAt,
  tkResMatch,
  tkRowPrices,
  tkElig,
  tkComparabilityKey,
  tkLowest,
  tkCostSolve,
} = core;

export default core;
