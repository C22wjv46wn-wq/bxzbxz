import { Package, FileText, ListChecks } from "lucide-react";
import { DocumentType } from "../services/documentGenerator";

interface DocumentTypeTabsProps {
  activeType: DocumentType;
  onTypeChange: (type: DocumentType) => void;
}

const tabs = [
  { id: "waybill" as DocumentType, label: "物流运单", icon: Package },
  { id: "quote" as DocumentType, label: "报价单", icon: FileText },
  { id: "shipment" as DocumentType, label: "发货清单", icon: ListChecks },
];

export const DocumentTypeTabs = ({ activeType, onTypeChange }: DocumentTypeTabsProps) => {
  return (
    <div className="flex gap-2 mb-6">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeType === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTypeChange(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-200
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }
            `}
          >
            <Icon className="w-5 h-5" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
