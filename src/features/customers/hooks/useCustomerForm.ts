import { useState, useCallback} from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import type { CustomerFormData, CustomerFormErrors, TouchedFields, CustomerFormProps } from '../types';
import { validateCustomerForm, validateFullName, validateDni, validatePhone } from '../validations/customerValidations';
import { createCustomer} from '../services/customerService';
import { toast } from 'sonner';

export const useCustomerForm = ({initialData, onSuccess} : CustomerFormProps) =>{
    
    const [formData, setFormData] = useState<CustomerFormData>({                //establecemos estados iniciales como vacios.
        fullName: initialData?.fullName || '',
        dni: initialData?.dni || '',
        phone: initialData?.phone || '',
    });

    const [errors, setErrors] = useState<CustomerFormErrors>({}); //estados para errores, tambien vacios al inicio.

    const [touched, setTouched] = useState<TouchedFields>({         //estados para saber si el campo ha sido tocado o no.Establece como false al inicio.
        fullName: false,
        dni: false,
        phone: false,
    })

    const [isSubmitting, setIsSubmitting] = useState(false);  //estado para decir que ele fomrulario se estqa enviando, se usa setsubmiting true antes de la llamada asincrona y se pone false al final de la llamada


    const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {      //escucha cambios en el estado del formulario 
        
        const { name, value } = e.currentTarget;       //desestructuramos el evento en name,value. 

        setFormData(prev => ({      //usamos el valor del estado previo que no cambio y actualizamos solo el campo con el valor nuevo
            ...prev,
            [name]: value,
        }));

        if (touched[name as keyof TouchedFields] && errors[name as keyof CustomerFormErrors]){    // condicional de si ya fue tocado y si tiene error previo, de esta forma solo actualiza despues de que el usuario haya interactuado con el campo y si es que ya tiene un error, asi no se muestran errores antes de que el usuario interactue con el campo.
            let fieldError: string | undefined;

            switch (name) {
                case 'fullName':
                    fieldError = validateFullName(value);
                break;
                case 'dni':
                    fieldError = validateDni(value);
                break;
                case 'phone':
                    fieldError = validatePhone(value);
                break;
            }
            setErrors(prev => ({     //usamos el valor previo del error y si el error cambia se actualiza
                ...prev,
                [name]: fieldError,
            }));
    }
  }, [touched, errors]);//son dependencias, si cambia touched o errors se vuelve a usar handle change, sirve para que se actualice el error en tiempo real 


    const handleBlur = useCallback((e:FocusEvent<HTMLInputElement>) => {    
       /*este valida si se pierde el foco del campo, es decir si interactuo con un campo y lo dejo, lo marca como tocado y lo valida
       directamente relacionado con el handlechange ya que este lo marca como touched  y lo valida si no nunca estarian touched ni 
       con errores para que el handle change lo verifique de nuevo, es como la primer validacion que activa las demas. */
       
        const { name, value} = e.currentTarget;

        setTouched(prev => ({      //lo marca como touched 
            ...prev,
            [name] : true,
        }));

        let fieldError: string | undefined;

         switch (name) {                     //lo valida dependiendo del campo, es como la primer validacion que activa las demas.
                case 'fullName':
                    fieldError = validateFullName(value);
                break;
                case 'dni':
                    fieldError = validateDni(value);
                break;
                case 'phone':
                    fieldError = validatePhone(value);
                break;
            }
            setErrors(prev => ({          //carga errores por primera vez 
                ...prev,
                [name]: fieldError,
            }));

    },[])


    const handleSubmit = useCallback(async(e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        setTouched({           //esto fuerza a moostrar todos lo errores debido a que activa el condicional del handle change que valida si fue tocado.
            fullName: true,
            dni: true,
            phone:true,
        });

        const validation = validateCustomerForm(formData); //valida el fomrmulario completo.
        
        if(!validation.isValid){
            setErrors(validation.errors)
            const firstErrorField = Object.keys(validation.errors)[0];
            document.getElementsByName(firstErrorField)[0]?.focus();
            return;
        }

        setIsSubmitting(true);
        
        //Aca va la simulacion de la llamada a la api para cargar el cliente
        try {
      
            await createCustomer(formData);
            toast.success('Cliente registrado con éxito');

            setFormData({
                fullName: '',
                dni: '',
                phone: '',
            });

            setErrors({});

            setTouched({
                fullName: false,
                dni: false,
                phone: false,
            });

            if (onSuccess) {
                onSuccess(formData);
            }

        } catch (error) {
        console.error('Error al registrar cliente:', error);
        toast.error('Error al registrar cliente');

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

