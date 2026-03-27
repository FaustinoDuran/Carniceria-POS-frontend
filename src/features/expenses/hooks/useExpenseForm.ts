import { useState, useCallback} from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import type { ExpenseFormData, ExpenseFormErrors, TouchedFields, ExpenseFormProps } from '../types';
import { validateExpenseForm, validateAmount,validateCategory,validateDescription } from '../validations/expenseValidations';
import { createExpense } from '../services/expenseService';

export const useExpenseForm = ({initialData, onSuccess} : ExpenseFormProps) =>{
    
    //seteo de estados iniciales
    const [formData, setFormData] = useState<ExpenseFormData>({
        amount: initialData?.amount || '',
        category: initialData?.category || '',
        description: initialData?.description || '',
    });

    const [errors, setErrors] = useState<ExpenseFormErrors>({});

    const [touched, setTouched] = useState<TouchedFields>({
        amount: false,
        category: false,
        description: false,
    })

    const [isSubmitting, setIsSubmitting] = useState(false);


    //Validaciones 

    //revalida 
    const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        
        const { name, value } = e.currentTarget;

        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));

        if (touched[name as keyof TouchedFields] && errors[name as keyof ExpenseFormErrors]){
            let fieldError: string | undefined;

            switch (name) {
                case 'amount':
                    fieldError = validateAmount(value);
                break;
                case 'category':
                    fieldError = validateCategory(value);
                break;
                case 'description':
                    fieldError = validateDescription(value);
                break;
            }
            setErrors(prev => ({
                ...prev,
                [name]: fieldError,
            }));
    }
  }, [touched, errors]);

    const handleBlur = useCallback((e:FocusEvent<HTMLInputElement>) => {
        const { name, value} = e.currentTarget;

        setTouched(prev => ({
            ...prev,
            [name] : true,
        }));

        let fieldError: string | undefined;

         switch (name) {
                case 'amount':
                    fieldError = validateAmount(value);
                break;
                case 'category':
                    fieldError = validateCategory(value);
                break;
                case 'description':
                    fieldError = validateDescription(value);
                break;
            }
            setErrors(prev => ({
                ...prev,
                [name]: fieldError,
            }));

    },[])

    const handleSubmit = useCallback(async(e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        setTouched({
            amount: true,
            category: true,
            description:true,
        });

        const validation = validateExpenseForm(formData);
        
        if(!validation.isValid){
            setErrors(validation.errors)
            const firstErrorField = Object.keys(validation.errors)[0];
            document.getElementsByName(firstErrorField)[0]?.focus();
            return;
        }

        setIsSubmitting(true);
        
        
        
        try {
      
            await createExpense(formData);
            
            setFormData({
                amount: '',
                category: '',
                description: '',
            });

            setErrors({});

            setTouched({
                amount: false,
                category: false,
                description: false,
            });

            if (onSuccess) {
                onSuccess(formData);
            }

        } catch (error) {
        console.error('Error al registrar gasto:', error);
        
        } finally {setIsSubmitting(false)}

    },[formData, onSuccess])
    return {
        formData,
        errors,
        isSubmitting,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
     }
}