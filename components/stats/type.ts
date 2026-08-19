import type { PnaleChallengeType } from "../panel/types";

export interface ChallengePurchasedType {
  challenge: PnaleChallengeType;
  challengeId: string;
  createdAt: string;
  endDate: string;
  id: string;
  progress: number;
  startDate: string;
  status: "ACTIVE" | "COMPLETED";
  totalPaid: number;
  updatedAt: string;
  userId: string;
}
