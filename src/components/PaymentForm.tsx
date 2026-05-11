import { DollarSign, CreditCard, FileText } from "lucide-react";
import { PricingInfo } from "../services/documentGenerator";

interface PaymentFormProps {
  paymentMethod: string;
  remarks: string;
  insurance: number;
  onPaymentChange: (method: string) => void;
  onRemarksChange: (remarks: string) => void;
  onInsuranceChange: (insurance: number) => void;
}

const paymentMethods = [
  { id: "提付", label: "提付", description: "收货方付款" },
  { id: "月结", label: "月结", description: "月底统一结算" },
  { id: "到付", label: "到付", description: "货物到达后付款" },
  { id: "预付", label: "预付", description: "发货方提前付款" },
];

export const PaymentForm = ({
  paymentMethod,
  remarks,
  insurance,
  onPaymentChange,
  onRemarksChange,
  onInsuranceChange,
}: PaymentFormProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
          <DollarSign className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">费用与备注</h3>
          <p className="text-sm text-gray-500">设置付款方式和备注信息</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <CreditCard className="w-4 h-4 inline mr-1" />
            付款方式
          </label>
          <div className="grid grid-cols-2 gap-2">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => onPaymentChange(method.id)}
                className={`
                  p-3 rounded-lg border-2 transition-all text-left
                  ${
                    paymentMethod === method.id
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300 text-gray-600"
                  }
                `}
              >
                <div className="font-medium text-sm">{method.label}</div>
                <div className="text-xs text-gray-400">{method.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            保价金额 (元)
          </label>
          <input
            type="number"
            min="0"
            step="100"
            value={insurance}
            onChange={(e) => onInsuranceChange(parseFloat(e.target.value) || 0)}
            placeholder="请输入保价金额（可选）"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
          <p className="text-xs text-gray-400 mt-1">保价费率：0.2%</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <FileText className="w-4 h-4 inline mr-1" />
            备注信息
          </label>
          <textarea
            value={remarks}
            onChange={(e) => onRemarksChange(e.target.value)}
            placeholder="请输入特殊要求或备注说明（可选）"
            rows={3}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
          />
        </div>
      </div>
    </div>
  );
};
