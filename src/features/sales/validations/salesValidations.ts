import type {SaleFormData, SaleFormErrors, ValidationResult, payMethod} from '../types';

const VALID_PAY_METHODS: payMethod[] = [
  'Cash',
  'Credit Card', 
  'Debit Card',
  'Transfer',
  'Current Account'
];

export const validateAmountMeat = (amount: string): string | undefined => {
  
  if (!amount.trim()) {
    return undefined;
  }
  
  const numericAmount = parseFloat(amount);

  if (isNaN(numericAmount)) {
    return 'El monto debe ser un número válido';
  }

  if (numericAmount <= 0) {
    return 'El monto debe ser mayor a 0';
  }

  if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
    return 'El monto puede tener máximo 2 decimales';
  }

  return undefined;
};

export const validateAmountMerchandise = (amount: string): string | undefined => {
  
  if (!amount.trim()) {
    return undefined;
  }
  
  const numericAmount = parseFloat(amount);
  
  if (isNaN(numericAmount)) {
    return 'El monto debe ser un número válido';
  }
  
  if (numericAmount <= 0) {
    return 'El monto debe ser mayor a 0';
  }

  if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
    return 'El monto puede tener máximo 2 decimales';
  }

  return undefined;
};

export const validatePayMethod = (payMethod: string): string | undefined => {
  
  if (!payMethod.trim()) {
    return 'Debe seleccionar un método de pago';
  }

  if (!VALID_PAY_METHODS.includes(payMethod as payMethod)) {
    return 'Método de pago inválido';
  }

  return undefined;
};

export const validateSaleForm = (formData: SaleFormData): ValidationResult => {
  const errors: SaleFormErrors = {};

  
  const amountMeatError = validateAmountMeat(formData.amountMeat);
  if (amountMeatError) {
    errors.amountMeat = amountMeatError;
  }

  
  const amountMerchandiseError = validateAmountMerchandise(formData.amountMerchandise);
  if (amountMerchandiseError) {
    errors.amountMerchandise = amountMerchandiseError;
  }

  
  const payMethodError = validatePayMethod(formData.payMethod);
  if (payMethodError) {
    errors.payMethod = payMethodError;
  }

  
  const meatAmount = parseFloat(formData.amountMeat) || 0;
  const merchandiseAmount = parseFloat(formData.amountMerchandise) || 0;
  const totalAmount = meatAmount + merchandiseAmount;

  if (totalAmount <= 0) {
    
    errors.amountMeat = 'Debe ingresar al menos carne o mercadería';
    errors.amountMerchandise = 'Debe ingresar al menos carne o mercadería';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};