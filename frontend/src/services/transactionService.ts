
import { toast } from '@/hooks/use-toast';

const API_BASE_URL = "http://localhost:5000/api";

export interface TransactionFormData {
  type: 'payroll' | 'expense' | 'income';
  transactionType: string;
  amount: number;
  description: string;
  from?: string;
  to?: string;
  employeeId?: string;
  departmentId?: string;
  salary?: number;
  bonus?: number;
}

export const transactionService = {
  addTransaction: async (data: TransactionFormData): Promise<any> => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`${API_BASE_URL}/admin/add-transaction`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add transaction");
      }

      return await response.json();
    } catch (error) {
      console.error('Error adding transaction:', error);
      throw error;
    }
  },

  getTransactions: async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`${API_BASE_URL}/tax-authority/view-transactions`, {
        headers: {
          "Authorization": `Bearer ${token}`
        },
        credentials: 'include',
      });

      if (!response.ok) throw new Error('Failed to fetch transactions');
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching transactions:', error);
      throw error;
    }
  }
};
