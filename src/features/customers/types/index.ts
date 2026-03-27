export interface Customer{
    id: string;
    fullName: string;
    dni: string;
    phone?: string;
    totalDebt: number;
    pendingSales: number;
    createdAt: string;  
    updatedAt: string;
}

export interface CustomerFormData{
    fullName: string;
    dni: string;
    phone: string;
}

export interface CustomerFormErrors{
    fullName?: string;
    dni?: string;
    phone?: string;
}

export interface ValidationResult{
    isValid: boolean;
    errors: CustomerFormErrors;
}

export interface TouchedFields{
    fullName: boolean;
    dni: boolean;
    phone: boolean;
}

export interface CustomerFormProps {
  initialData?: Partial<CustomerFormData>;
  onSuccess?: (customer: CustomerFormData) => void;
  onCancel?: () => void;
}

