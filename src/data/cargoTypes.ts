export interface CargoType {
  id: string;
  name: string;
  surcharge: number;
  description: string;
}

export const cargoTypes: CargoType[] = [
  {
    id: "normal",
    name: "普通货物",
    surcharge: 0,
    description: "标准费率，无附加费用",
  },
  {
    id: "electronic",
    name: "电子产品",
    surcharge: 0.5,
    description: "手机、电脑等，需要保价处理",
  },
  {
    id: "fragile",
    name: "易碎物品",
    surcharge: 0.3,
    description: "玻璃、陶瓷等，需要轻拿轻放",
  },
  {
    id: "liquid",
    name: "液体/粉末",
    surcharge: 0.4,
    description: "液体或粉末状物品",
  },
  {
    id: "valuable",
    name: "贵重物品",
    surcharge: 1.0,
    description: "珠宝、黄金等高价值物品",
  },
  {
    id: "cold_chain",
    name: "冷链物品",
    surcharge: 2.0,
    description: "需要冷藏运输的物品",
  },
];

export const cargoUnits = ["件", "箱", "个", "台", "套", "吨", "公斤", "立方米"];

export const getCargoTypeById = (id: string): CargoType | undefined => {
  return cargoTypes.find((type) => type.id === id);
};
