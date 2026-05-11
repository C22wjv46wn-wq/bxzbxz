import { useEffect } from "react";
import { ArrowLeft, Trash2, Edit3, FileText, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/appStore";
import { HistoryRecord } from "../services/storageService";

export const HistoryPage = () => {
  const navigate = useNavigate();
  const { history, loadHistory, deleteHistoryRecord, loadFromHistory } = useAppStore();

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleView = (record: HistoryRecord) => {
    loadFromHistory(record);
    navigate("/");
  };

  const handleDelete = (id: string) => {
    if (window.confirm("确定要删除这条记录吗？")) {
      deleteHistoryRecord(id);
    }
  };

  const documentTypeLabels = {
    waybill: "运单",
    quote: "报价单",
    shipment: "发货清单",
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/")}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
                <span className="text-gray-700 font-medium">返回</span>
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold">SJ</span>
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900">历史记录</h1>
                  <p className="text-sm text-gray-500">共 {history.length} 条记录</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {history.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h2 className="text-xl font-semibold text-gray-700 mb-2">暂无历史记录</h2>
            <p className="text-gray-500 mb-6">您还没有生成过任何物流单据</p>
            <button
              onClick={() => navigate("/")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg transition-colors"
            >
              立即生成
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((record) => (
              <div
                key={record.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                        {documentTypeLabels[record.document.documentType]}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(record.createdAt)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 mb-1">单据编号</p>
                        <p className="font-mono font-medium text-gray-900">
                          {record.document.documentNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 mb-1">运费合计</p>
                        <p className="font-bold text-lg text-red-600">
                          ¥{record.document.pricing.total.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                      <div>
                        <p className="text-gray-500">发货人</p>
                        <p className="text-gray-900">
                          {record.document.sender.name} · {record.document.sender.city}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">收货人</p>
                        <p className="text-gray-900">
                          {record.document.receiver.name} · {record.document.receiver.city}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 text-sm">
                      <p className="text-gray-500">
                        货物：{record.document.cargo.name} · {record.document.cargo.quantity}
                        {record.document.cargo.unit}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleView(record)}
                      className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                      title="查看详情"
                    >
                      <Edit3 className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(record.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                      title="删除"
                    >
                      <Trash2 className="w-5 h-5 text-gray-600 group-hover:text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
