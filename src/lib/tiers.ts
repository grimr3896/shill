
export const TIERS = [
  { id: 1, invest: 13266, returns: 33165, multiplier: "2.5x", label: "Tier 1", duration: "Within 48 HRS" },
  { id: 2, invest: 44220, returns: 132660, multiplier: "3.0x", label: "Tier 2", duration: "Within 48 HRS" },
  { id: 3, invest: 88440, returns: 309540, multiplier: "3.5x", label: "Tier 3", duration: "Within 48 HRS" },
  { id: 4, invest: 132660, returns: 503508, multiplier: "3.8x", label: "Tier 4", duration: "Within 48 HRS" },
  { id: 5, invest: 176880, returns: 972840, multiplier: "5.5x", label: "Tier 5", duration: "Within 48 HRS" },
  { id: 6, invest: 221100, returns: 1326600, multiplier: "6.0x", label: "Tier 6", duration: "Within 48 HRS" },
];

export type Tier = (typeof TIERS)[0];
