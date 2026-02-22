// Example gold rates (PKR). You can fetch real-time from an API.
const GOLD_RATE_PER_GRAM_24K = 44325.16;  // example from 16 Feb 2026
const SILVER_RATE_PER_GRAM = 840;         // approx, update as needed

// Nisab thresholds (in grams)
const NISAB_GOLD_GRAMS = 87.48;
const NISAB_SILVER_GRAMS = 612.36;

// Utility: calculate value from weight and rate
export function valueFromWeight(weight, ratePerGram) {
  if (weight <= 0) return 0;
  return weight * ratePerGram;
}

// Zakat on a single asset
export function calculateAssetZakat(value) {
  if (value <= 0) return 0;
  return Number((value * 0.025).toFixed(2));
}

// Zakat on gold (taking purity into account)
export function calculateGoldZakat({ grams = 0, purity = 24 }) {
  // purity factor: 24K is pure; lower karats get adjusted
  const rate = (purity / 24) * GOLD_RATE_PER_GRAM_24K;
  const totalValue = valueFromWeight(grams, rate);
  return calculateAssetZakat(totalValue);
}

// Zakat on silver
export function calculateSilverZakat({ grams = 0 }) {
  const totalValue = valueFromWeight(grams, SILVER_RATE_PER_GRAM);
  return calculateAssetZakat(totalValue);
}

// Total zakat for all assets
export function calculateTotalZakat({
  cash = 0,
  gold = { grams: 0, purity: 24 },
  silver = { grams: 0 },
  investments = 0,
  liabilities = 0
}) {

  // Compute each asset value
  const cashValue = cash;
  const goldValue = valueFromWeight(gold.grams, (gold.purity / 24) * GOLD_RATE_PER_GRAM_24K);
  const silverValue = valueFromWeight(silver.grams, SILVER_RATE_PER_GRAM);

  // Net worth = total assets – liabilities
  const netWorth = cashValue + goldValue + silverValue + investments - liabilities;

  // Nisab check: must meet either gold or silver threshold
  const nisabValueGold = NISAB_GOLD_GRAMS * GOLD_RATE_PER_GRAM_24K;
  const nisabValueSilver = NISAB_SILVER_GRAMS * SILVER_RATE_PER_GRAM;

  const reachesNisab = netWorth >= Math.min(nisabValueGold, nisabValueSilver);

  if (!reachesNisab) return { zakatDue: 0, netWorth };

  // Zakat = 2.5% of net worth
  const zakatDue = Number((netWorth * 0.025).toFixed(2));
  return { zakatDue, netWorth };
}