import type { ExpenseFormData, ExpenseFormErrors, ValidationResult } from '../types';

export const validateCategory = (category:string) : string | undefined => {
    if (!category.trim()) {
        return 'La categoria es requerida.';
    }

    if (category.trim().length < 5) {
        return 'La categoria debe tener al menos 5 caracteres.';
    }

    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(category)) {
        return 'La categoria solo puede contener letras y espacios';
    }
    return undefined;
}

export const validateAmount = (amount: string): string | undefined => {
  if (!amount.trim()) {
    return 'El monto es requerido';
  }

  const amountLimpio = amount.replace(/[.-]/g, '');
  
  if (!/^\d+$/.test(amountLimpio)) {
    return 'El monto solo puede contener números';
  }
  
  return undefined;
};
export const validateDescription = (description:string) : string | undefined => {
    if (!description.trim()) {
        return 'La descripcion es requerida.';
    }

    if (description.trim().length < 5) {
        return 'La descripcion debe tener al menos 5 caracteres.';
    }

    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(description)) {
        return 'La descripcion solo puede contener letras y espacios';
    }
    return undefined;
}


;

export const validateExpenseForm = (formData: ExpenseFormData) : ValidationResult=> {
    const errors: ExpenseFormErrors = {};

    const nameError = validateCategory(formData.category);
    if (nameError){
        errors.category = nameError;
    }

     const descriptionError = validateDescription(formData.description || '');
    if (descriptionError) {
        errors.description = descriptionError;
    }
  
    const amountError = validateAmount(formData.amount.toString());
    if (amountError) {
        errors.amount = amountError;
    }    
    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
} 
