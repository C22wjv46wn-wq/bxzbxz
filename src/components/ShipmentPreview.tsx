import { LogisticsDocument } from "../services/documentGenerator";

interface ShipmentPreviewProps {
  document: LogisticsDocument;
}

export const ShipmentPreview = ({ document }: ShipmentPreviewProps) => {
  return (
    <div className="bg-white" id="shipment-document">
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
            <h2 className="text-xl font-bold mt-2">发货清单</h2>
            <p className="text-xs text-gray-500 mt-1">清单编号：{document.documentNumber}</p>
          </div>

          <div className="flex justify-between items-center mb-4 text-sm">
            <div>
              <p><span className="text-gray-500">发货日期：</span>{document.createDate}</p>
            </div>
            <div className="text-right">
              <p><span className="text-gray-500">单据状态：</span><span className="text-green-600 font-bold">已制单</span></p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div className="border border-black p-3">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">发货人信息</div>
              <p className="mb-1">姓名：{document.sender.name}</p>
              <p className="mb-1">电话：{document.sender.phone}</p>
              <p>地址：{document.sender.city}{document.sender.address}</p>
            </div>
            <div className="border border-black p-3">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">收货人信息</div>
              <p className="mb-1">姓名：{document.receiver.name}</p>
              <p className="mb-1">电话：{document.receiver.phone}</p>
              <p>地址：{document.receiver.city}{document.receiver.address}</p>
            </div>
          </div>

          <table className="w-full border-collapse border border-black text-sm mb-4">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black p-2 text-center">序号</th>
                <th className="border border-black p-2 text-center">货物名称</th>
                <th className="border border-black p-2 text-center">数量</th>
                <th className="border border-black p-2 text-center">单位</th>
                <th className="border border-black p-2 text-center">重量(kg)</th>
                <th className="border border-black p-2 text-center">体积(m³)</th>
                <th className="border border-black p-2 text-center">备注</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2 text-center">1</td>
                <td className="border border-black p-2 text-center">{document.cargo.name}</td>
                <td className="border border-black p-2 text-center">{document.cargo.quantity}</td>
                <td className="border border-black p-2 text-center">{document.cargo.unit}</td>
                <td className="border border-black p-2 text-center">{document.cargo.weight}</td>
                <td className="border border-black p-2 text-center">{document.cargo.volume}</td>
                <td className="border border-black p-2 text-center">-</td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="bg-gray-100 font-bold">
                <td colSpan={2} className="border border-black p-2 text-center">合计</td>
                <td className="border border-black p-2 text-center">{document.cargo.quantity}</td>
                <td className="border border-black p-2 text-center">{document.cargo.unit}</td>
                <td className="border border-black p-2 text-center">{document.cargo.weight}</td>
                <td className="border border-black p-2 text-center">{document.cargo.volume}</td>
                <td className="border border-black p-2 text-center">-</td>
              </tr>
            </tfoot>
          </table>

          <div className="border border-black p-3 mb-4 text-sm">
            <div className="font-bold text-xs bg-gray-100 p-1 mb-2">运输信息</div>
            <div className="grid grid-cols-3 gap-4">
              <p><span className="text-gray-500">始发地：</span>{document.sender.city}</p>
              <p><span className="text-gray-500">目的地：</span>{document.receiver.city}</p>
              <p><span className="text-gray-500">运距：</span>约{document.pricing.distance}公里</p>
            </div>
          </div>

          <div className="border border-black p-3 mb-4 text-sm">
            <div className="font-bold text-xs bg-gray-100 p-1 mb-2">费用明细</div>
            <div className="grid grid-cols-2 gap-2">
              <p><span className="text-gray-500">运费：</span>¥{document.pricing.total.toFixed(2)}</p>
              <p><span className="text-gray-500">付款方式：</span>{document.paymentMethod}</p>
            </div>
          </div>

          {document.remarks && (
            <div className="border border-black p-3 mb-4 text-sm">
              <div className="font-bold text-xs bg-gray-100 p-1 mb-2">备注说明</div>
              <p>{document.remarks}</p>
            </div>
          )}

          <div className="flex justify-between items-end pt-4 border-t-2 border-black">
            <div className="text-xs text-gray-600">
              <p>客服电话：400-888-6666</p>
              <p>网址：www.shunjie56.com</p>
            </div>
            <div className="text-center">
              <p className="text-sm mb-4">发货人签字：__________</p>
              <div className="w-20 h-20 border-4 border-red-600 rounded-full flex items-center justify-center">
                <span className="text-red-600 text-xs font-bold">发货章</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
