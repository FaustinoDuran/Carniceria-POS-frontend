import type { ExpenseFormData } from '../types';

export const createExpense = async (data: ExpenseFormData): Promise<void> => {

  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('Gasto registrado:', data);
};