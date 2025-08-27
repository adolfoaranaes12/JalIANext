export type Toggles = {
  availabilityExpansion: boolean;
  speedToFirstContact: boolean;
  speedToFirstAppointment: boolean;
  selfScheduling: boolean;
  directVsOta: boolean;
};

export function estimateRange(t: Toggles) {
  // Base monthly inquiry proxy for hotels with no data
  // You can refine or let user change it
  const baseInquiries = 200;

  // Availability First, Speed Second - reweighted coefficients
  const w = {
    availabilityExpansion: t.availabilityExpansion ? 0.15 : 0, // More days, hours, and slots + clear visibility
    speedToFirstContact: t.speedToFirstContact ? 0.10 : 0, // Sub-5 min; bonus under 60s
    speedToFirstAppointment: t.speedToFirstAppointment ? 0.08 : 0, // Pull-forward: same/next day
    selfScheduling: t.selfScheduling ? 0.06 : 0, // Friction killer
    directVsOta: t.directVsOta ? 0.05 : 0 // Hotel-specific add-on
  };

  const liftPct = Object.values(w).reduce((a, b) => a + b, 0); // 0 to ~0.44
  const low = Math.round(baseInquiries * (liftPct * 0.5));
  const high = Math.round(baseInquiries * liftPct);

  return { low, high }; // show as "extra booked inquiries per month" proxy
}
