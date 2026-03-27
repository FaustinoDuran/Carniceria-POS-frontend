import type { CustomerFormData, CustomerFormErrors, ValidationResult } from '../types';

export const validateFullName = (name:string) : string | undefined => {
    if (!name.trim()) {
        return 'El nombre es requerido.';
    }

    if (name.trim().length < 3) {
        return 'El nombre debe tener al menos 3 caracteres.';
    }

    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name)) {
        return 'El nombre solo puede contener letras y espacios';
    }
    return undefined;
}

export const validateDni = (dni: string): string | undefined => {
  if (!dni.trim()) {
    return 'El DNI es requerido';
  }

  const dniLimpio = dni.replace(/[.-]/g, '');
  
  if (!/^\d+$/.test(dniLimpio)) {
    return 'El DNI solo puede contener números';
  }
  
  if (dniLimpio.length < 7 || dniLimpio.length > 8) {
    return 'El DNI debe tener entre 7 y 8 dígitos';
  }
  
  return undefined;
};


export const validatePhone = (phone: string): string | undefined => {

  if (!phone.trim()) {
    return undefined;
  }

  const phoneLimpio = phone.replace(/[\s\-()]/g, '');

  if (!/^(\+?\d+)$/.test(phoneLimpio)) {
    return 'El teléfono debe contener solo números';
  }
  
  if (phoneLimpio.length !==10 ) {
    return 'El teléfono debe tener 10 dígitos (4 de zona y 6 del número)';
  }
  
  return undefined;
};

export const validateCustomerForm = (formData: CustomerFormData) : ValidationResult=> {
    const errors: CustomerFormErrors = {};

    const nameError = validateFullName(formData.fullName);
    if (nameError){
        errors.fullName = nameError;
    }

     const dniError = validateDni(formData.dni);
    if (dniError) {
        errors.dni = dniError;
    }
  
    const phoneError = validatePhone(formData.phone);
    if (phoneError) {
        errors.phone = phoneError;
    }    
    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
} 
