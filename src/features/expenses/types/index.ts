
export interface ExpenseFormData { 
    category: string;
    amount: string;
    description?: string;
}

export interface ExpenseFormErrors {
    category?: string;
    amount?: string;
    description?: string;
}

export interface ValidationResult {
    isValid: boolean;
    errors: ExpenseFormErrors;
}

export interface TouchedFields {
    category: boolean;
    amount: boolean;
    description: boolean;
}

export interface ExpenseFormProps {
    initialData?: Partial<ExpenseFormData>;
    onSuccess?: (expense: ExpenseFormData) => void;
    onCancel?: () => void;
}

