export type payMethod = 'Cash' | 'Credit Card' | 'Debit Card' | 'Transfer' | 'Current Account';

export interface Sale {
    id: string;
    amountMeat: number;
    amountMerchandise: number;
    payMethod: payMethod;
    date: string;
}

export interface SaleFormData {
    amountMeat: string;
    amountMerchandise: string;
    payMethod: payMethod;
}

export interface SaleFormErrors {
    amountMeat?: string;
    amountMerchandise?: string;
    payMethod?: string;
}

export interface ValidationResult {
    isValid: boolean;
    errors: SaleFormErrors;
}

export interface TouchedFields {
    amountMeat: boolean;
    amountMerchandise: boolean;
    payMethod: boolean;
}

export interface SaleFormProps {
    initialData?: Partial<SaleFormData>;
    onSuccess?: (sale: SaleFormData) => void;
    onCancel?: () => void;
}

