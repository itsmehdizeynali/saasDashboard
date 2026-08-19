export interface PanelUserType {
  name: string;
  id: string;
  avatar: null | string;
  bio?: null | string;
  createdAt?: string;
  email?: string;
  role?: "USER" | "ADMIN";
}

export interface PanelMessageType {
  chatId: string;
  content: string;
  createdAt: string;
  id: string;
  isDeleted: boolean;
  isEdited: boolean;
  isRead: boolean;
  senderId: string;
  updatedAt: string | Date;
}
export interface PanelChatsMessagesPropsType {
  messages: PanelMessageType[];
  users: PanelUserType[];
}

export interface ChatListItemType {
  id: string;
  lastMessage: PanelMessageType;
  lastInteraction: string;
  partner: { id: string; name: string; avatar: null | string };
  unreadCount: number;
}
export interface ChatFormBoxType {
  content: string;
}

export interface PanelNoteType {
  content: string;
  createdAt: string;
  id: string;
  title: string;
  updatedAt: string;
  userId: string;
}

export interface PanelNotificationType {
  createdAt: string;
  id: string;
  isRead: boolean;
  message: string;
  title: string;
  userId: string;
}

export type TransactionTypes =
  | "DEPOSIT"
  | "WITHDRAW"
  | "CHALLENGE_PURCHASE"
  | "CHALLENGE_PAYMENT"
  | "REWARD";
export type TransactionStatuses = "PENDING" | "SUCCESS" | "FAILED";
export interface TransactionType {
  id: string;
  walletId: string;
  amount: number;
  type: TransactionTypes;
  status: TransactionStatuses;
  description: string | null;
  createdAt: string;
}
export interface TransactionsTableDataTypes {
  transactions: TransactionType[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PnaleChallengeType {
  createdAt: string;
  id: string;
  title: string;
  price: number;
  duration: number;
  reward: number;
  description?: string;
  isActive: boolean;
  target: number;
}

export interface PanelCalendarType {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  color: string;
  type: string;
  createdAt: string;
  userId: string;
}

export interface PanelDashboardPerformanceType {
  activityCount: number;
  day: "Sun" | "Mon" | "The" | "Wed" | "Thu" | "Fri" | "Sat";
}

export interface PanelWalletTransactionsType {
  hasPagination?: boolean;
}
