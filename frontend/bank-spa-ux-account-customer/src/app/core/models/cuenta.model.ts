export interface Cuenta {
  accountId: number;
  accountNumber?: string;
  accountType: 'SAVINGS' | 'CHECKING';
  initialAmount: number;
  status: boolean;
  customerId: number;
}
