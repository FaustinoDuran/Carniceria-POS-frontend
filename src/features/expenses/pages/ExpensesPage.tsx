import type { ExpenseFormData } from '../types';
import ExpenseForm from '../components/ExpenseForm/ExpenseForm';

const ExpensesPage = () => {
  const handleSuccess = (expense: ExpenseFormData) => {
    console.log('Gasto guardado:', expense);
  };

  return (
    <div>
      <ExpenseForm onSuccess={handleSuccess} />
    </div>
  );
};

export default ExpensesPage;
