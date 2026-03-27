import type { Customer, CustomerFormData } from '../types';



const delay = (ms = 200) => new Promise(resolve => setTimeout(resolve, ms));
const genId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;



export const createCustomer = async (data: CustomerFormData): Promise<Customer> => {
  await delay();
  const now = new Date().toISOString();
  const customer: Customer = {
    id: genId(),
    fullName: data.fullName.trim(),
    dni: data.dni.trim(),
    phone: data.phone?.trim(),
    totalDebt: 0,
    pendingSales: 0,
    createdAt: now,
    updatedAt: now,
  };
  console.log('[mock] POST /customers -> Cliente creado con éxito', customer);
  return customer;
};

