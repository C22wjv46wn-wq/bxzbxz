export interface PriceRule {
  distanceRange: [number, number];
  baseFreight: number;
  perKgRate: number;
  description: string;
}

export const priceRules: PriceRule[] = [
  {
    distanceRange: [0, 50],
    baseFreight: 8,
    perKgRate: 1,
    description: "同城配送",
  },
  {
    distanceRange: [51, 500],
    baseFreight: 12,
    perKgRate: 1.5,
    description: "省内运输",
  },
  {
    distanceRange: [501, 1000],
    baseFreight: 18,
    perKgRate: 2,
    description: "邻省运输",
  },
  {
    distanceRange: [1001, 2000],
    baseFreight: 25,
    perKgRate: 2.5,
    description: "跨区运输",
  },
  {
    distanceRange: [2001, Infinity],
    baseFreight: 35,
    perKgRate: 3,
    description: "远程运输",
  },
];

export const getPriceRuleByDistance = (distance: number): PriceRule => {
  const rule = priceRules.find(
    (r) => distance >= r.distanceRange[0] && distance <= r.distanceRange[1]
  );
  return rule || priceRules[priceRules.length - 1];
};

export const INSURANCE_RATE = 0.002;
export const VOLUME_RATE = 6000;
