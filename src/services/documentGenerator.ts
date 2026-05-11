import { calculateLogisticsPrice, PriceCalculationParams } from "./priceCalculator";

export type DocumentType = "waybill" | "quote" | "shipment";

export interface SenderInfo {
  name: string;
  phone: string;
  city: string;
  address: string;
}

export interface ReceiverInfo {
  name: string;
  phone: string;
  city: string;
  address: string;
}

export interface CargoInfo {
  name: string;
  quantity: number;
  unit: string;
  weight: number;
  volume: number;
  typeId: string;
}

export interface PricingInfo {
  insurance: number;
}

export interface LogisticsDocument {
  documentNumber: string;
  documentType: DocumentType;
  createDate: string;
  sender: SenderInfo;
  receiver: ReceiverInfo;
  cargo: CargoInfo;
  pricing: {
    distance: number;
    baseFreight: number;
    weightFee: number;
    volumeWeightFee: number;
    cargoSurcharge: number;
    insuranceFee: number;
    insurance: number;
    total: number;
  };
  paymentMethod: string;
  remarks: string;
  salesperson: string;
}

export interface FormData {
  sender: SenderInfo;
  receiver: ReceiverInfo;
  cargo: CargoInfo;
  pricing: PricingInfo;
  paymentMethod: string;
  remarks: string;
}

const typePrefixes: Record<DocumentType, string> = {
  waybill: "SJYD",
  quote: "SJBJ",
  shipment: "SJFH",
};

export const generateDocumentNumber = (type: DocumentType): string => {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString().slice(2, 8);
  return `${typePrefixes[type]}-${dateStr}-${random}`;
};

export const generateDocument = (formData: FormData, type: DocumentType): LogisticsDocument => {
  const params: PriceCalculationParams = {
    origin: formData.sender.city,
    destination: formData.receiver.city,
    weight: formData.cargo.weight,
    volume: formData.cargo.volume,
    cargoTypeId: formData.cargo.typeId,
    insurance: formData.pricing?.insurance || 0,
  };

  const pricing = calculateLogisticsPrice(params);

  return {
    documentNumber: generateDocumentNumber(type),
    documentType: type,
    createDate: new Date().toISOString().slice(0, 10),
    sender: formData.sender,
    receiver: formData.receiver,
    cargo: formData.cargo,
    pricing: {
      ...pricing,
      insurance: formData.pricing?.insurance || 0,
    },
    paymentMethod: formData.paymentMethod || "提付",
    remarks: formData.remarks || "",
    salesperson: "系统自动",
  };
};
