export type UserType = 'herder' | 'buyer' | 'admin';
export type UserStatus = 'pending' | 'approved' | 'rejected';
export type LivestockCategory = 'cattle' | 'sheep' | 'goat';
export type LivestockStatus = 'on_sale' | 'reserved' | 'sold' | 'offline';
export type OfferStatus = 'pending' | 'accepted' | 'rejected' | 'negotiating' | 'expired';
export type TransactionStatus = 'pending_payment' | 'paid' | 'completed' | 'cancelled' | 'disputed';
export type WithdrawalStatus = 'pending' | 'processing' | 'completed' | 'rejected';

export interface User {
  id: string;
  phone: string;
  userType: UserType;
  realName: string;
  avatar?: string;
  status: UserStatus;
  createdAt: string;
}

export interface HerderProfile {
  userId: string;
  regionProvince: string;
  regionCity: string;
  regionCounty: string;
  pastureName: string;
  livestockScale: string;
  idCardFront?: string;
  idCardBack?: string;
  pasturePhotos?: string[];
  verificationStatus: UserStatus;
}

export interface BuyerProfile {
  userId: string;
  companyName: string;
  businessLicense?: string;
  contactName: string;
  contactPhone: string;
  businessType: string;
  verificationStatus: UserStatus;
}

export interface Livestock {
  id: string;
  userId: string;
  herderName: string;
  herderPhone: string;
  herderRegion: string;
  category: LivestockCategory;
  breed: string;
  quantity: number;
  weightAvg: number;
  weightUnit: 'kg' | 'jin';
  priceExpected: number;
  priceUnit: 'head' | 'kg';
  images: string[];
  videoUrl?: string;
  description?: string;
  healthCertificate?: string;
  status: LivestockStatus;
  createdAt: string;
}

export interface Offer {
  id: string;
  livestockId: string;
  livestock?: Livestock;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  priceOffered: number;
  quantity: number;
  message?: string;
  status: OfferStatus;
  negotiationHistory?: NegotiationMessage[];
  expiresAt: string;
  respondedAt?: string;
  createdAt: string;
}

export interface NegotiationMessage {
  from: 'buyer' | 'herder';
  price: number;
  message?: string;
  timestamp: string;
}

export interface Transaction {
  id: string;
  offerId: string;
  livestockId: string;
  livestock?: Livestock;
  sellerId: string;
  sellerName: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  finalPrice: number;
  quantity: number;
  status: TransactionStatus;
  deliveryProvince: string;
  deliveryCity: string;
  deliveryAddress?: string;
  deliveryTime?: string;
  paymentTime?: string;
  completionTime?: string;
  createdAt: string;
}

export interface Wallet {
  userId: string;
  balance: number;
  frozenAmount: number;
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  type: 'income' | 'expense' | 'withdraw' | 'refund' | 'frozen' | 'unfrozen';
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  relatedTransactionId?: string;
  description: string;
  createdAt: string;
}

export interface Withdrawal {
  id: string;
  walletId: string;
  amount: number;
  fee: number;
  bankName: string;
  bankAccount: string;
  bankUsername: string;
  status: WithdrawalStatus;
  rejectReason?: string;
  processedAt?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'offer' | 'transaction' | 'system' | 'withdraw';
  title: string;
  content: string;
  data?: Record<string, unknown>;
  isRead: boolean;
  createdAt: string;
}

export interface Statistics {
  totalUsers: number;
  herderCount: number;
  buyerCount: number;
  totalLivestock: number;
  totalTransactions: number;
  totalTransactionAmount: number;
  pendingAudits: number;
  pendingWithdrawals: number;
}
