// Turns the Prices document into a monthly estimate, so the calculator never keeps its own prices.

const firstNumber = (text, fallback) => {
  const match = String(text || "").match(/\d+/);
  return match ? Number(match[0]) : fallback;
};

// Each price row covers a quantity named in it ("10 reels" = 10, "Single reel" = 1).
// The best per-video rate the client has reached applies to every video, so 12 reels cost 12 x $25.
export function volumeRates(rows = []) {
  return rows
    .map((row) => ({ from: firstNumber(row.name, 1), each: row.price / firstNumber(row.name, 1) }))
    .filter((rate) => Number.isFinite(rate.each) && rate.each > 0)
    .sort((a, b) => a.from - b.from);
}

export function rateFor(rates, count) {
  const reached = rates.filter((rate) => count >= rate.from);
  const pool = reached.length ? reached : rates.slice(0, 1);
  return Math.min(...pool.map((rate) => rate.each));
}

// What a monthly plan includes, read from its first feature line:
// "30 short-form videos + 4 long-form videos or 2 podcast episodes".
export function planAllowance(plan) {
  const line = (plan.features || []).join(" ");
  const read = (pattern) => {
    const match = line.match(pattern);
    return match ? Number(match[1]) : 0;
  };
  return {
    short: read(/(\d+)\s+short-form/i),
    long: read(/(\d+)\s+long-form/i),
    podcast: read(/(\d+)\s+podcast/i),
  };
}

const REELS_PER_EPISODE = 6;

export function estimate(prices, counts, podcastReels) {
  const single = prices.singleProjects || {};
  const lines = [];

  for (const key of ["reelsAndShorts", "ugcAds"]) {
    const count = counts[key] || 0;
    if (!count) continue;
    const each = rateFor(volumeRates(single[key]), count);
    lines.push({ key, count, each, total: Math.round(count * each * 100) / 100 });
  }

  const podcastRows = single.podcast || [];
  if (counts.podcast) {
    const row = podcastRows[podcastReels && podcastRows[1] ? 1 : 0];
    if (row) lines.push({ key: "podcast", count: counts.podcast, each: row.price, total: counts.podcast * row.price });
  }

  for (const key of ["talkingHead", "motionGraphics"]) {
    const row = (single[key] || [])[0];
    if (counts[key] && row) lines.push({ key, count: counts[key], each: row.price, total: counts[key] * row.price });
  }

  const total = lines.reduce((sum, line) => sum + line.total, 0);

  // A plan is suggested only when it covers everything chosen and costs less.
  const short = (counts.reelsAndShorts || 0) + (counts.ugcAds || 0) + (podcastReels ? (counts.podcast || 0) * REELS_PER_EPISODE : 0);
  const plan = counts.motionGraphics ? null : (prices.monthlyPackages || [])
    .map((item) => ({ ...item, allowance: planAllowance(item) }))
    .filter(({ allowance }) => {
      if (!allowance.short) return false;
      const longShare = allowance.long ? (counts.talkingHead || 0) / allowance.long : (counts.talkingHead ? Infinity : 0);
      const podShare = allowance.podcast ? (counts.podcast || 0) / allowance.podcast : (counts.podcast ? Infinity : 0);
      return short <= allowance.short && longShare + podShare <= 1;
    })
    .sort((a, b) => a.monthlyPrice - b.monthlyPrice)
    .find((item) => item.monthlyPrice < total) || null;

  return { lines, total, plan };
}

export const money = (value) =>
  `$${value.toLocaleString("en-US", { minimumFractionDigits: value % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
