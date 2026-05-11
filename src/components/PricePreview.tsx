import { useMemo } from "react";
import { Calculator, Truck, Package, Shield, AlertTriangle } from "lucide-react";
import { calculateLogisticsPrice } from "../services/priceCalculator";
import { FormData } from "../services/documentGenerator";

interface PricePreviewProps {
  formData: FormData;
}

export const PricePreview = ({ formData }: PricePreviewProps) => {
  const priceResult = useMemo(() => {
    if (!formData.sender.city || !formData.receiver.city) {
      return null;
    }

    return calculateLogisticsPrice({
      origin: formData.sender.city,
      destination: formData.receiver.city,
      weight: formData.cargo.weight,
      volume: formData.cargo.volume,
      cargoTypeId: formData.cargo.typeId,
      insurance: formData.pricing.insurance,
    });
  }, [formData]);

  if (!formData.sender.city || !formData.receiver.city) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
        <div className="flex items-center gap-2 text-gray-500">
          <Calculator className="w-5 h-5" />
          <span className="font-medium">价格预览</span>
        </div>
        <p className="text-sm text-gray-400 mt-2">
          请先填写发货地和收货地城市以获取价格估算
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
      <div className="flex items-center gap-2 text-blue-700 mb-4">
        <Calculator className="w-5 h-5" />
        <span className="font-semibold">价格预览</span>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 flex items-center gap-1">
            <Truck className="w-4 h-4" />
            基础运费
          </span>
          <span className="font-medium text-gray-800">
            ¥{priceResult?.baseFreight.toFixed(2)}
          </span>
        </div>

        {priceResult && priceResult.weightFee > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 flex items-center gap-1">
              <Package className="w-4 h-4" />
              续重费用
            </span>
            <span className="font-medium text-gray-800">
              ¥{priceResult.weightFee.toFixed(2)}
            </span>
          </div>
        )}

        {priceResult && priceResult.cargoSurcharge > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" />
              货物附加费
            </span>
            <span className="font-medium text-gray-800">
              ¥{priceResult.cargoSurcharge.toFixed(2)}
            </span>
          </div>
        )}

        {priceResult && formData.pricing.insurance > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 flex items-center gap-1">
              <Shield className="w-4 h-4" />
              保价费
            </span>
            <span className="font-medium text-gray-800">
              ¥{priceResult.insuranceFee.toFixed(2)}
            </span>
          </div>
        )}

        <div className="border-t border-blue-200 pt-3 mt-3">
          <div className="flex justify-between items-center">
            <span className="text-blue-800 font-medium">预估总价</span>
            <span className="text-2xl font-bold text-blue-700">
              ¥{priceResult?.total.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="text-xs text-gray-500 bg-white/50 rounded-lg p-2 mt-2">
          <p>运距约 {priceResult?.distance} 公里</p>
          <p>实际费用以最终结算为准</p>
        </div>
      </div>
    </div>
  );
};
