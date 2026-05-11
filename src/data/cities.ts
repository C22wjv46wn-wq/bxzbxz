export interface City {
  name: string;
  region: string;
}

export const cities: City[] = [
  { name: "上海", region: "华东" },
  { name: "南京", region: "华东" },
  { name: "杭州", region: "华东" },
  { name: "苏州", region: "华东" },
  { name: "宁波", region: "华东" },
  { name: "合肥", region: "华东" },
  { name: "福州", region: "华东" },
  { name: "厦门", region: "华东" },
  { name: "南昌", region: "华东" },
  { name: "济南", region: "华东" },
  { name: "北京", region: "华北" },
  { name: "天津", region: "华北" },
  { name: "石家庄", region: "华北" },
  { name: "太原", region: "华北" },
  { name: "呼和浩特", region: "华北" },
  { name: "武汉", region: "华中" },
  { name: "长沙", region: "华中" },
  { name: "郑州", region: "华中" },
  { name: "广州", region: "华南" },
  { name: "深圳", region: "华南" },
  { name: "东莞", region: "华南" },
  { name: "佛山", region: "华南" },
  { name: "南宁", region: "华南" },
  { name: "海口", region: "华南" },
  { name: "成都", region: "西南" },
  { name: "重庆", region: "西南" },
  { name: "昆明", region: "西南" },
  { name: "贵阳", region: "西南" },
  { name: "拉萨", region: "西南" },
  { name: "沈阳", region: "东北" },
  { name: "大连", region: "东北" },
  { name: "长春", region: "东北" },
  { name: "哈尔滨", region: "东北" },
  { name: "西安", region: "西北" },
  { name: "兰州", region: "西北" },
  { name: "西宁", region: "西北" },
  { name: "银川", region: "西北" },
  { name: "乌鲁木齐", region: "西北" },
];

export const regions = ["华东", "华北", "华中", "华南", "西南", "东北", "西北"];

export const getRegionCities = (region: string): City[] => {
  return cities.filter((city) => city.region === region);
};
