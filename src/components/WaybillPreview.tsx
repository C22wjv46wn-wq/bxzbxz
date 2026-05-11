import { LogisticsDocument } from "../services/documentGenerator";

interface WaybillPreviewProps {
  document: LogisticsDocument;
}

export const WaybillPreview = ({ document }: WaybillPreviewProps) => {
  return (
    <div className="bg-white" id="waybill-document">
      <div className="border-2 border-black p-4 m-4">
        <div className="border border-black p-4">
          <div className="text-center border-b-2 border-black pb-3 mb-4">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SJ</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-wider">顺捷物流</h1>
                <p className="text-sm text-gray-600">SHUNJIE LOGISTICS</p>
              </div>
            </div>
            <h2 className="text-xl font-bold mt-2">货物运单</h2>
            <p className="text-xs text-gray-500 mt-1">运单号：{document.documentNumber}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="border border-black p-2">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">发货人信息</div>
              <div className="space-y-1">
                <p><span className="text-gray-500">姓名：</span>{document.sender.name}</p>
                <p><span className="text-gray-500">电话：</span>{document.sender.phone}</p>
                <p><span className="text-gray-500">地址：</span>{document.sender.city}{document.sender.address}</p>
              </div>
            </div>

            <div className="border border-black p-2">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">收货人信息</div>
              <div className="space-y-1">
                <p><span className="text-gray-500">姓名：</span>{document.receiver.name}</p>
                <p><span className="text-gray-500">电话：</span>{document.receiver.phone}</p>
                <p><span className="text-gray-500">地址：</span>{document.receiver.city}{document.receiver.address}</p>
              </div>
            </div>
          </div>

          <div className="border border-black p-2 mt-4 text-sm">
            <div className="font-bold text-xs bg-gray-100 p-1 mb-2">货物信息</div>
            <div className="grid grid-cols-4 gap-2">
              <p><span className="text-gray-500">品名：</span>{document.cargo.name}</p>
              <p><span className="text-gray-500">数量：</span>{document.cargo.quantity}{document.cargo.unit}</p>
              <p><span className="text-gray-500">重量：</span>{document.cargo.weight}kg</p>
              <p><span className="text-gray-500">体积：</span>{document.cargo.volume}m³</p>
            </div>
          </div>

          <div className="border border-black p-2 mt-4 text-sm">
            <div className="font-bold text-xs bg-gray-100 p-1 mb-2">费用信息</div>
            <div className="grid grid-cols-2 gap-2">
              <p><span className="text-gray-500">基础运费：</span>¥{document.pricing.baseFreight.toFixed(2)}</p>
              <p><span className="text-gray-500">续重费用：</span>¥{document.pricing.weightFee.toFixed(2)}</p>
              {document.pricing.cargoSurcharge > 0 && (
                <p><span className="text-gray-500">附加费：</span>¥{document.pricing.cargoSurcharge.toFixed(2)}</p>
              )}
              {document.pricing.insurance > 0 && (
                <>
                  <p><span className="text-gray-500">保价金额：</span>¥{document.pricing.insurance.toFixed(2)}</p>
                  <p><span className="text-gray-500">保价费：</span>¥{document.pricing.insuranceFee.toFixed(2)}</p>
                </>
              )}
              <p className="col-span-2 font-bold text-base pt-2 border-t">
                <span className="text-orange-600">运费合计：</span>
                <span className="text-red-600 text-xl">¥{document.pricing.total.toFixed(2)}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
            <div className="border border-black p-2">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">付款方式</div>
              <p className="font-bold text-red-600">{document.paymentMethod}</p>
            </div>
            <div className="border border-black p-2">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">开单日期</div>
              <p>{document.createDate}</p>
            </div>
            <div className="border border-black p-2">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">业务员</div>
              <p>{document.salesperson}</p>
            </div>
          </div>

          {document.remarks && (
            <div className="border border-black p-2 mt-4 text-sm">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">备注</div>
              <p>{document.remarks}</p>
            </div>
          )}

          <div className="flex justify-between items-end mt-4 pt-4 border-t-2 border-black">
            <div className="text-xs text-gray-600">
              <p>客服电话：400-888-6666</p>
              <p>网址：www.shunjie56.com</p>
            </div>
            <div className="w-24 h-24 border-2 border-red-600 rounded-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-red-600 rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold text-xs">签收章</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
