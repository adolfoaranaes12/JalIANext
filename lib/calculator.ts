export type Toggles = {
  afterHours: boolean;
  sub5min: boolean;
  selfScheduling: boolean;
  sameNextDay: boolean;
  otaHeavy: boolean;
};

export function estimateRange(t: Toggles) {
  // Base monthly inquiry proxy for hotels with no data
  // You can refine or let user change it
  const baseInquiries = 200;

  // Very conservative lift weights
  const w = {
    afterHours: t.afterHours ? 0.08 : 0,
    sub5min: t.sub5min ? 0.12 : 0,
    selfScheduling: t.selfScheduling ? 0.06 : 0,
    sameNextDay: t.sameNextDay ? 0.07 : 0,
    otaHeavy: t.otaHeavy ? 0.05 : 0 // direct recapture
  };

  const liftPct = Object.values(w).reduce((a, b) => a + b, 0); // 0 to ~0.38
  const low = Math.round(baseInquiries * (liftPct * 0.5));
  const high = Math.round(baseInquiries * liftPct);

  return { low, high }; // show as "extra booked inquiries per month" proxy
}
