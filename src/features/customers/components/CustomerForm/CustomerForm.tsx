import { Users } from 'lucide-react';
import styles from './CustomerForm.module.css';
import {useCustomerForm} from '../../hooks/useCustomerForm';
import type {CustomerFormProps} from '../../types';



const CustomerForm = ({initialData, onSuccess, onCancel} : CustomerFormProps) =>{
    
   const form = useCustomerForm({initialData,onSuccess})

  return (
    <form onSubmit={form.handleSubmit} className={styles.form} noValidate>
      <h2 className={styles.title}><Users size={20}/> Nuevo Cliente</h2>


      {/* Nombre Completo */}
      <div className={styles.formGroup}>
        <label htmlFor="fullName" className={styles.label}>
          Nombre Completo <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={form.formData.fullName}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          disabled={form.isSubmitting}
          className={`${styles.input} ${form.touched.fullName && form.errors.fullName ? styles.inputError : ''}`}
          aria-invalid={form.touched.fullName && !!form.errors.fullName}
          aria-describedby={form.errors.fullName ? 'fullName-error' : undefined}
          placeholder="Juan Pérez"
        />
        {form.touched.fullName && form.errors.fullName && (
          <span id="fullName-error" className={styles.errorMessage}>
            {form.errors.fullName}
          </span>
        )}
      </div>

      {/* DNI */}
      <div className={styles.formGroup}>
        <label htmlFor="dni" className={styles.label}>
          DNI <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="dni"
          name="dni"
          value={form.formData.dni}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          disabled={form.isSubmitting}
          className={`${styles.input} ${form.touched.dni && form.errors.dni ? styles.inputError : ''}`}
          aria-invalid={form.touched.dni && !!form.errors.dni}
          aria-describedby={form.errors.dni ? 'dni-error' : undefined}
          placeholder="12.345.678"
        />
        {form.touched.dni && form.errors.dni && (
          <span id="dni-error" className={styles.errorMessage}>
            {form.errors.dni}
          </span>
        )}
      </div>


      {/* Teléfono */}
      <div className={styles.formGroup}>
        <label htmlFor="phone" className={styles.label}>
          Teléfono
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={form.formData.phone}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          disabled={form.isSubmitting}
          className={`${styles.input} ${form.touched.phone && form.errors.phone ? styles.inputError : ''}`}
          aria-invalid={form.touched.phone && !!form.errors.phone}
          aria-describedby={form.errors.phone ? 'phone-error' : undefined}
          placeholder="+56 9 1234 5678"
        />
        {form.touched.phone && form.errors.phone && (
          <span id="phone-error" className={styles.errorMessage}>
            {form.errors.phone}
          </span>
        )}
      </div>

      {/* Botones */}
      <div className={styles.buttonGroup}>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={form.isSubmitting}
            className={styles.cancelButton}
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          disabled={form.isSubmitting}
          className={styles.submitButton}
        >
          {form.isSubmitting ? 'Registrando...' : 'Registrar Cliente'}
        </button>
      </div>
    </form>
  );
};

export default CustomerForm;              

