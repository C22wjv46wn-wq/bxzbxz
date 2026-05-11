import { LogisticsDocument } from "../services/documentGenerator";

interface QuotePreviewProps {
  document: LogisticsDocument;
}

export const QuotePreview = ({ document }: QuotePreviewProps) => {
  return (
    <div className="bg-white" id="quote-document">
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
            <h2 className="text-xl font-bold mt-2">物流报价单</h2>
            <p className="text-xs text-gray-500 mt-1">报价单号：{document.documentNumber}</p>
          </div>

          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-sm"><span className="text-gray-500">客户名称：</span>{document.sender.name}</p>
              <p className="text-sm"><span className="text-gray-500">报价日期：</span>{document.createDate}</p>
            </div>
            <div>
              <p className="text-sm"><span className="text-gray-500">联系人：</span>{document.sender.name}</p>
              <p className="text-sm"><span className="text-gray-500">联系电话：</span>{document.sender.phone}</p>
            </div>
          </div>

          <table className="w-full border-collapse border border-black text-sm mb-4">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black p-2 text-left">序号</th>
                <th className="border border-black p-2 text-left">服务项目</th>
                <th className="border border-black p-2 text-right">金额（元）</th>
                <th className="border border-black p-2 text-left">备注</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">1</td>
                <td className="border border-black p-2">基础运费（{document.sender.city} → {document.receiver.city}，约{document.pricing.distance}公里）</td>
                <td className="border border-black p-2 text-right">¥{document.pricing.baseFreight.toFixed(2)}</td>
                <td className="border border-black p-2">首重</td>
              </tr>
              <tr>
                <td className="border border-black p-2">2</td>
                <td className="border border-black p-2">续重费用（{document.cargo.weight}kg）</td>
                <td className="border border-black p-2 text-right">¥{document.pricing.weightFee.toFixed(2)}</td>
                <td className="border border-black p-2">超出首重部分</td>
              </tr>
              {document.pricing.volumeWeightFee > 0 && (
                <tr>
                  <td className="border border-black p-2">3</td>
                  <td className="border border-black p-2">体积重附加费</td>
                  <td className="border border-black p-2 text-right">¥{document.pricing.volumeWeightFee.toFixed(2)}</td>
                  <td className="border border-black p-2">按体积计费</td>
                </tr>
              )}
              {document.pricing.cargoSurcharge > 0 && (
                <tr>
                  <td className="border border-black p-2">{document.pricing.volumeWeightFee > 0 ? 4 : 3}</td>
                  <td className="border border-black p-2">货物附加费</td>
                  <td className="border border-black p-2 text-right">¥{document.pricing.cargoSurcharge.toFixed(2)}</td>
                  <td className="border border-black p-2">特殊货物处理</td>
                </tr>
              )}
              {document.pricing.insurance > 0 && (
                <tr>
                  <td className="border border-black p-2">{document.pricing.volumeWeightFee > 0 || document.pricing.cargoSurcharge > 0 ? 5 : 3}</td>
                  <td className="border border-black p-2">保价费（保价金额：¥{document.pricing.insurance.toFixed(2)}）</td>
                  <td className="border border-black p-2 text-right">¥{document.pricing.insuranceFee.toFixed(2)}</td>
                  <td className="border border-black p-2">费率0.2%</td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="bg-gray-100 font-bold">
                <td colSpan={2} className="border border-black p-2 text-right">费用合计</td>
                <td className="border border-black p-2 text-right text-red-600 text-lg">¥{document.pricing.total.toFixed(2)}</td>
                <td className="border border-black p-2"></td>
              </tr>
            </tfoot>
          </table>

          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div className="border border-black p-3">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">发货信息</div>
              <p>{document.sender.city}{document.sender.address}</p>
              <p>联系人：{document.sender.name}</p>
              <p>电话：{document.sender.phone}</p>
            </div>
            <div className="border border-black p-3">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">收货信息</div>
              <p>{document.receiver.city}{document.receiver.address}</p>
              <p>联系人：{document.receiver.name}</p>
              <p>电话：{document.receiver.phone}</p>
            </div>
          </div>

          <div className="border border-black p-2 mb-4 text-sm">
            <div className="font-bold text-xs bg-gray-100 p-1 mb-2">货物明细</div>
            <div className="grid grid-cols-4 gap-2">
              <p><span className="text-gray-500">品名：</span>{document.cargo.name}</p>
              <p><span className="text-gray-500">数量：</span>{document.cargo.quantity}{document.cargo.unit}</p>
              <p><span className="text-gray-500">重量：</span>{document.cargo.weight}kg</p>
              <p><span className="text-gray-500">体积：</span>{document.cargo.volume}m³</p>
            </div>
          </div>

          {document.remarks && (
            <div className="border border-black p-2 mb-4 text-sm">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">备注说明</div>
              <p>{document.remarks}</p>
            </div>
          )}

          <div className="flex justify-between items-end pt-4 border-t-2 border-black">
            <div className="text-xs text-gray-600">
              <p>客服电话：400-888-6666</p>
              <p>网址：www.shunjie56.com</p>
              <p>报价有效期：自报价之日起7天</p>
            </div>
            <div className="text-center">
              <p className="text-sm mb-2">顺捷物流有限公司</p>
              <div className="w-20 h-20 border-4 border-red-600 rounded-full flex items-center justify-center">
                <span className="text-red-600 text-xs font-bold">公章</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
