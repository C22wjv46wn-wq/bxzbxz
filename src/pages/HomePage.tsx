import { useEffect, useState } from "react";
import { Sparkles, Image as ImageIcon, Printer, RotateCcw, Save, History, ChevronRight } from "lucide-react";
import { DocumentTypeTabs } from "../components/DocumentTypeTabs";
import { SenderForm } from "../components/SenderForm";
import { ReceiverForm } from "../components/ReceiverForm";
import { CargoForm } from "../components/CargoForm";
import { PaymentForm } from "../components/PaymentForm";
import { PricePreview } from "../components/PricePreview";
import { WaybillPreview } from "../components/WaybillPreview";
import { QuotePreview } from "../components/QuotePreview";
import { ShipmentPreview } from "../components/ShipmentPreview";
import { useAppStore } from "../store/appStore";
import { exportToImage, exportToPDF, printDocument } from "../services/exportService";

export const HomePage = () => {
  const {
    documentType,
    formData,
    currentDocument,
    setDocumentType,
    updateSender,
    updateReceiver,
    updateCargo,
    updatePricing,
    updatePaymentMethod,
    updateRemarks,
    generateDocument,
    saveCurrentDocument,
    resetForm,
    loadHistory,
  } = useAppStore();

  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleGenerate = () => {
    generateDocument();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleExportImage = async () => {
    if (!currentDocument) return;
    const elementId = `${documentType}-document`;
    try {
      await exportToImage(elementId);
    } catch (error) {
      console.error("导出图片失败:", error);
    }
  };

  const handleExportPDF = async () => {
    if (!currentDocument) return;
    const elementId = `${documentType}-document`;
    try {
      await exportToPDF(elementId);
    } catch (error) {
      console.error("导出PDF失败:", error);
    }
  };

  const handlePrint = () => {
    if (!currentDocument) return;
    const elementId = `${documentType}-document`;
    try {
      printDocument(elementId);
    } catch (error) {
      console.error("打印失败:", error);
    }
  };

  const handleSave = () => {
    saveCurrentDocument();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleReset = () => {
    resetForm();
    setShowSuccess(false);
  };

  const documentTypeLabels = {
    waybill: "运单",
    quote: "报价单",
    shipment: "发货清单",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                <span className="text-white font-bold text-xl">SJ</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">顺捷物流</h1>
                <p className="text-sm text-gray-500">单据生成系统</p>
              </div>
            </div>
            <a
              href="/history"
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <History className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">历史记录</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <DocumentTypeTabs activeType={documentType} onTypeChange={setDocumentType} />
            <SenderForm data={formData.sender} onUpdate={updateSender} />
            <ReceiverForm data={formData.receiver} onUpdate={updateReceiver} />
            <CargoForm data={formData.cargo} onUpdate={updateCargo} />
            <PaymentForm
              paymentMethod={formData.paymentMethod}
              remarks={formData.remarks}
              insurance={formData.pricing.insurance}
              onPaymentChange={updatePaymentMethod}
              onRemarksChange={updateRemarks}
              onInsuranceChange={(v) => updatePricing({ insurance: v })}
            />
            <PricePreview formData={formData} />

            <div className="flex gap-3">
              <button
                onClick={handleGenerate}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-blue-600/30 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                生成{currentDocument ? "新" : ""}{documentTypeLabels[documentType]}
              </button>
              {currentDocument && (
                <button
                  onClick={handleReset}
                  className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-xl transition-colors flex items-center gap-2"
                >
                  <RotateCcw className="w-5 h-5" />
                  重置
                </button>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {documentTypeLabels[documentType]}预览
                </h2>
                {currentDocument && (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="p-2 hover:bg-green-50 rounded-lg transition-colors group"
                      title="保存到历史"
                    >
                      <Save className="w-5 h-5 text-gray-600 group-hover:text-green-600" />
                    </button>
                    <button
                      onClick={handleExportImage}
                      className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                      title="导出图片"
                    >
                      <ImageIcon className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                    </button>
                    <button
                      onClick={handleExportPDF}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                      title="导出PDF"
                    >
                      <svg className="w-5 h-5 text-gray-600 group-hover:text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 0C4.48 0 0 4.48 0 10c0 5.52 4.48 10 10 10s10-4.48 10-10S15.52 0 10 0zm-1 15V8l5 3.5L9 15z" />
                      </svg>
                    </button>
                    <button
                      onClick={handlePrint}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors group"
                      title="打印"
                    >
                      <Printer className="w-5 h-5 text-gray-600 group-hover:text-gray-800" />
                    </button>
                  </div>
                )}
              </div>

              {currentDocument ? (
                <div className="bg-gray-100 rounded-lg p-2 overflow-auto max-h-[800px]">
                  {documentType === "waybill" && <WaybillPreview document={currentDocument} />}
                  {documentType === "quote" && <QuotePreview document={currentDocument} />}
                  {documentType === "shipment" && <ShipmentPreview document={currentDocument} />}
                </div>
              ) : (
                <div className="h-[600px] flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                  <div className="text-center text-gray-400">
                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-lg font-medium mb-2">暂无{documentTypeLabels[documentType]}</p>
                    <p className="text-sm">请填写左侧表单信息并点击"生成"按钮</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {showSuccess && (
        <div className="fixed bottom-8 right-8 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-medium">
            {currentDocument ? "操作成功！" : "生成成功！"}
          </span>
        </div>
      )}
    </div>
  );
};
