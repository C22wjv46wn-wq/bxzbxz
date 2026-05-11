import { create } from "zustand";
import { DocumentType, FormData, LogisticsDocument, generateDocument } from "../services/documentGenerator";
import { saveToHistory, getHistory, deleteFromHistory, HistoryRecord } from "../services/storageService";

interface AppState {
  documentType: DocumentType;
  formData: FormData;
  currentDocument: LogisticsDocument | null;
  history: HistoryRecord[];
  isGenerating: boolean;
  
  setDocumentType: (type: DocumentType) => void;
  updateSender: (data: Partial<FormData["sender"]>) => void;
  updateReceiver: (data: Partial<FormData["receiver"]>) => void;
  updateCargo: (data: Partial<FormData["cargo"]>) => void;
  updatePricing: (data: Partial<FormData["pricing"]>) => void;
  updatePaymentMethod: (method: string) => void;
  updateRemarks: (remarks: string) => void;
  generateDocument: () => void;
  saveCurrentDocument: () => void;
  loadHistory: () => void;
  deleteHistoryRecord: (id: string) => void;
  resetForm: () => void;
  loadFromHistory: (record: HistoryRecord) => void;
}

const initialFormData: FormData = {
  sender: {
    name: "",
    phone: "",
    city: "",
    address: "",
  },
  receiver: {
    name: "",
    phone: "",
    city: "",
    address: "",
  },
  cargo: {
    name: "",
    quantity: 1,
    unit: "件",
    weight: 1,
    volume: 0.01,
    typeId: "normal",
  },
  pricing: {
    insurance: 0,
  },
  paymentMethod: "提付",
  remarks: "",
};

export const useAppStore = create<AppState>((set, get) => ({
  documentType: "waybill",
  formData: initialFormData,
  currentDocument: null,
  history: [],
  isGenerating: false,

  setDocumentType: (type) => set({ documentType: type }),

  updateSender: (data) =>
    set((state) => ({
      formData: {
        ...state.formData,
        sender: { ...state.formData.sender, ...data },
      },
    })),

  updateReceiver: (data) =>
    set((state) => ({
      formData: {
        ...state.formData,
        receiver: { ...state.formData.receiver, ...data },
      },
    })),

  updateCargo: (data) =>
    set((state) => ({
      formData: {
        ...state.formData,
        cargo: { ...state.formData.cargo, ...data },
      },
    })),

  updatePricing: (data) =>
    set((state) => ({
      formData: {
        ...state.formData,
        pricing: { ...state.formData.pricing, ...data },
      },
    })),

  updatePaymentMethod: (method) =>
    set((state) => ({
      formData: { ...state.formData, paymentMethod: method },
    })),

  updateRemarks: (remarks) =>
    set((state) => ({
      formData: { ...state.formData, remarks },
    })),

  generateDocument: () => {
    set({ isGenerating: true });
    const { formData, documentType } = get();
    const doc = generateDocument(formData, documentType);
    set({ currentDocument: doc, isGenerating: false });
  },

  saveCurrentDocument: () => {
    const { currentDocument } = get();
    if (currentDocument) {
      saveToHistory(currentDocument);
      get().loadHistory();
    }
  },

  loadHistory: () => {
    const history = getHistory();
    set({ history });
  },

  deleteHistoryRecord: (id) => {
    deleteFromHistory(id);
    get().loadHistory();
  },

  resetForm: () => {
    set({ 
      formData: initialFormData, 
      currentDocument: null,
      documentType: "waybill" 
    });
  },

  loadFromHistory: (record) => {
    const { document } = record;
    set({
      documentType: document.documentType,
      formData: {
        sender: document.sender,
        receiver: document.receiver,
        cargo: document.cargo,
        pricing: { insurance: document.pricing.insurance },
        paymentMethod: document.paymentMethod,
        remarks: document.remarks,
      },
      currentDocument: document,
    });
  },
}));
