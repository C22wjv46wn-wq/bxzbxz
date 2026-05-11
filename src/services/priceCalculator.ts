import { getPriceRuleByDistance, INSURANCE_RATE, VOLUME_RATE } from "../data/priceRules";
import { getCargoTypeById } from "../data/cargoTypes";

export interface PriceCalculationParams {
  origin: string;
  destination: string;
  weight: number;
  volume: number;
  cargoTypeId: string;
  insurance: number;
}

export interface PriceResult {
  distance: number;
  baseFreight: number;
  weightFee: number;
  volumeWeightFee: number;
  cargoSurcharge: number;
  insuranceFee: number;
  total: number;
}

const cityDistances: Record<string, number> = {
  "上海-北京": 1200,
  "上海-广州": 1500,
  "上海-深圳": 1500,
  "上海-成都": 2000,
  "上海-重庆": 1800,
  "上海-武汉": 800,
  "上海-西安": 1200,
  "上海-南京": 300,
  "上海-杭州": 180,
  "上海-天津": 1100,
  "北京-广州": 2300,
  "北京-深圳": 2300,
  "北京-成都": 1800,
  "北京-重庆": 1900,
  "北京-武汉": 1200,
  "北京-西安": 1000,
  "北京-天津": 120,
  "广州-深圳": 140,
  "广州-成都": 1500,
  "广州-重庆": 1300,
  "成都-重庆": 300,
  "武汉-长沙": 350,
  "武汉-郑州": 500,
  "西安-兰州": 600,
};

const getRegionDistance = (origin: string, destination: string): number => {
  const regions: Record<string, number> = {
    "华东": 1,
    "华北": 2,
    "华中": 3,
    "华南": 4,
    "西南": 5,
    "东北": 6,
    "西北": 7,
  };
  
  const regionCities: Record<string, string> = {
    "上海": "华东", "南京": "华东", "杭州": "华东", "苏州": "华东", "宁波": "华东",
    "合肥": "华东", "福州": "华东", "厦门": "华东", "南昌": "华东", "济南": "华东",
    "北京": "华北", "天津": "华北", "石家庄": "华北", "太原": "华北", "呼和浩特": "华北",
    "武汉": "华中", "长沙": "华中", "郑州": "华中",
    "广州": "华南", "深圳": "华南", "东莞": "华南", "佛山": "华南", "南宁": "华南", "海口": "华南",
    "成都": "西南", "重庆": "西南", "昆明": "西南", "贵阳": "西南", "拉萨": "西南",
    "沈阳": "东北", "大连": "东北", "长春": "东北", "哈尔滨": "东北",
    "西安": "西北", "兰州": "西北", "西宁": "西北", "银川": "西北", "乌鲁木齐": "西北",
  };
  
  const originRegion = regionCities[origin];
  const destRegion = regionCities[destination];
  
  if (!originRegion || !destRegion) {
    return 500;
  }
  
  return Math.abs(regions[originRegion] - regions[destRegion]) * 300 + 200;
};

export const getDistance = (origin: string, destination: string): number => {
  const key = `${origin}-${destination}`;
  const reverseKey = `${destination}-${origin}`;
  
  if (cityDistances[key]) return cityDistances[key];
  if (cityDistances[reverseKey]) return cityDistances[reverseKey];
  
  return getRegionDistance(origin, destination);
};

export const calculateVolumeWeight = (volume: number): number => {
  return (volume * 1000) / 6;
};

export const calculateLogisticsPrice = (params: PriceCalculationParams): PriceResult => {
  const { origin, destination, weight, volume, cargoTypeId, insurance } = params;
  
  const distance = getDistance(origin, destination);
  const priceRule = getPriceRuleByDistance(distance);
  
  let weightFee = 0;
  if (weight > 1) {
    weightFee = (weight - 1) * priceRule.perKgRate;
  }
  
  const volumeWeight = calculateVolumeWeight(volume);
  const chargeableWeight = Math.max(weight, volumeWeight);
  const volumeWeightFee = volumeWeight > weight ? (volumeWeight - weight) * priceRule.perKgRate * 0.5 : 0;
  
  const cargoType = getCargoTypeById(cargoTypeId);
  const surchargeRate = cargoType?.surcharge || 0;
  const cargoSurcharge = (priceRule.baseFreight + weightFee) * surchargeRate;
  
  const insuranceFee = insurance * INSURANCE_RATE;
  
  const subtotal = priceRule.baseFreight + weightFee + volumeWeightFee + cargoSurcharge;
  const total = subtotal + insuranceFee;
  
  return {
    distance,
    baseFreight: priceRule.baseFreight,
    weightFee: Math.round(weightFee * 100) / 100,
    volumeWeightFee: Math.round(volumeWeightFee * 100) / 100,
    cargoSurcharge: Math.round(cargoSurcharge * 100) / 100,
    insuranceFee: Math.round(insuranceFee * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
};
