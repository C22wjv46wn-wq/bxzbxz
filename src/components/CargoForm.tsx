import { Package } from "lucide-react";
import { cargoTypes, cargoUnits } from "../data/cargoTypes";
import { CargoInfo } from "../services/documentGenerator";

interface CargoFormProps {
  data: CargoInfo;
  onUpdate: (data: Partial<CargoInfo>) => void;
}

export const CargoForm = ({ data, onUpdate }: CargoFormProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
          <Package className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">货物信息</h3>
          <p className="text-sm text-gray-500">填写货物详细信息</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            货物名称
          </label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            placeholder="请输入货物名称"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              数量
            </label>
            <input
              type="number"
              min="1"
              value={data.quantity}
              onChange={(e) => onUpdate({ quantity: parseInt(e.target.value) || 1 })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              单位
            </label>
            <select
              value={data.unit}
              onChange={(e) => onUpdate({ unit: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            >
              {cargoUnits.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              货物类型
            </label>
            <select
              value={data.typeId}
              onChange={(e) => onUpdate({ typeId: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            >
              {cargoTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              重量 (kg)
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={data.weight}
              onChange={(e) => onUpdate({ weight: parseFloat(e.target.value) || 0 })}
              placeholder="请输入重量"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              体积 (m³)
            </label>
            <input
              type="number"
              min="0"
              step="0.001"
              value={data.volume}
              onChange={(e) => onUpdate({ volume: parseFloat(e.target.value) || 0 })}
              placeholder="请输入体积"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {data.typeId !== "normal" && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-sm text-amber-800">
              <span className="font-medium">提示：</span>
              {cargoTypes.find((t) => t.id === data.typeId)?.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
