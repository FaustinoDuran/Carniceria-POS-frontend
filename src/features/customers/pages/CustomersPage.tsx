import type {CustomerFormData} from '../types';
import CustomerForm from '../components/CustomerForm/CustomerForm';

const CustomersPage = () => {
  const handleSuccess = (customer: CustomerFormData) => {
    console.log('Cliente guardado:', customer);
  };

  return (
    <div>
      <CustomerForm onSuccess={handleSuccess} />
    </div>
  );
};

export default CustomersPage;