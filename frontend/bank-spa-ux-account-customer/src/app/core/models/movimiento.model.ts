export interface Movimiento {
  movementId: number;
  accountId?: number;
  accountNumber?: string;
  date: string;
  transactionType: 'CREDIT' | 'DEBIT';
  amount: number;
  finalAmount: number;
}
