export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  walletBalance: number;
  virtualAccount: {
    bankName: string;
    accountNumber: string;
  };
  kycStatus: "Unverified" | "Pending" | "Verified";
  transactions?: Transaction[];
}

export type TransactionType = "Credit" | "Debit";
export type TransactionCategory = "Wallet Funding" | "Airtime" | "Data" | "Electricity" | "Cable TV";
export type TransactionStatus = "Success" | "Pending" | "Failed";

export interface Transaction {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  status: TransactionStatus;
  reference: string;
  timestamp: number;
}

export interface ServiceItem {
  id: string;
  name: string;
  icon: string;
  category: TransactionCategory;
}
