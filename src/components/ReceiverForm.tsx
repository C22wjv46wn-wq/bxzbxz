import { MapPin } from "lucide-react";
import { regions, cities } from "../data/cities";
import { ReceiverInfo } from "../services/documentGenerator";

interface ReceiverFormProps {
  data: ReceiverInfo;
  onUpdate: (data: Partial<ReceiverInfo>) => void;
}

export const ReceiverForm = ({ data, onUpdate }: ReceiverFormProps) => {
  const handleRegionChange = (region: string) => {
    const regionCities = cities.filter((c) => c.region === region);
    onUpdate({ city: regionCities[0]?.name || "" });
  };

  const currentRegion = regions.find((r) =>
    cities.some((c) => c.name === data.city && c.region === r)
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-orange-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">收货人信息</h3>
          <p className="text-sm text-gray-500">填写收货人详细地址</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            收货人姓名
          </label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            placeholder="请输入收货人姓名"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            手机号码
          </label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => onUpdate({ phone: e.target.value })}
            placeholder="请输入11位手机号码"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              所在地区
            </label>
            <select
              value={currentRegion || ""}
              onChange={(e) => handleRegionChange(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="">选择地区</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              城市
            </label>
            <select
              value={data.city}
              onChange={(e) => onUpdate({ city: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="">选择城市</option>
              {currentRegion &&
                cities
                  .filter((c) => c.region === currentRegion)
                  .map((city) => (
                    <option key={city.name} value={city.name}>
                      {city.name}
                    </option>
                  ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            详细地址
          </label>
          <textarea
            value={data.address}
            onChange={(e) => onUpdate({ address: e.target.value })}
            placeholder="请输入详细地址，如街道、门牌号等"
            rows={2}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
          />
        </div>
      </div>
    </div>
  );
};
