import { DollarSign } from 'lucide-react';
import styles from './ExpenseForm.module.css';
import { useExpenseForm } from '../../hooks/useExpenseForm';
import type { ExpenseFormProps } from '../../types';

const ExpenseForm = ({ initialData, onSuccess, onCancel }: ExpenseFormProps) => {
  const form = useExpenseForm({ initialData, onSuccess });

  return (
    <form onSubmit={form.handleSubmit} className={styles.form} noValidate>
      <h2 className={styles.title}>
        <DollarSign size={20} /> Nuevo Gasto
      </h2>

      {/* Categoría */}
      <div className={styles.formGroup}>
        <label htmlFor="category" className={styles.label}>
          Categoría del gasto <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="category"
          name="category"
          value={form.formData.category}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          disabled={form.isSubmitting}
          className={`${styles.input} ${
            form.touched.category && form.errors.category ? styles.inputError : ''
          }`}
          aria-invalid={form.touched.category && !!form.errors.category}
          aria-describedby={form.errors.category ? 'category-error' : undefined}
          placeholder="Limpieza, pan, etc.."
        />
        {form.touched.category && form.errors.category && (
          <span id="category-error" className={styles.errorMessage}>
            {form.errors.category}
          </span>
        )}
      </div>

      {/* Monto */}
      <div className={styles.formGroup}>
        <label htmlFor="amount" className={styles.label}>
          Monto <span className={styles.required}>*</span>
        </label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={form.formData.amount}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          disabled={form.isSubmitting}
          className={`${styles.input} ${
            form.touched.amount && form.errors.amount ? styles.inputError : ''
          }`}
          aria-invalid={form.touched.amount && !!form.errors.amount}
          aria-describedby={form.errors.amount ? 'amount-error' : undefined}
          placeholder="10000"
          min="0"
          step="0.01"
        />
        {form.touched.amount && form.errors.amount && (
          <span id="amount-error" className={styles.errorMessage}>
            {form.errors.amount}
          </span>
        )}
      </div>

      {/* Descripción */}
      <div className={styles.formGroup}>
        <label htmlFor="description" className={styles.label}>
          Descripción
        </label>
        <input
          type="text"
          id="description"
          name="description"
          value={form.formData.description}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          disabled={form.isSubmitting}
          className={`${styles.input} ${
            form.touched.description && form.errors.description ? styles.inputError : ''
          }`}
          aria-invalid={form.touched.description && !!form.errors.description}
          aria-describedby={form.errors.description ? 'description-error' : undefined}
          placeholder="Descripción adicional (opcional)"
        />
        {form.touched.description && form.errors.description && (
          <span id="description-error" className={styles.errorMessage}>
            {form.errors.description}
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
          {form.isSubmitting ? 'Registrando...' : 'Registrar Gasto'}
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;              

