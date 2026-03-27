import { createBrowserRouter, RouterProvider} from 'react-router-dom'
import { lazy, Suspense} from 'react'
import AppLayout from '../components/layout/AppLayout'
import PageLoader from '../components/ui/PageLoader/PageLoader'

//lazy solo carga cuando se entra a esa page para ahorrar recursos.
const HomePage = lazy(() => import('../features/home/pages/HomePage'))

const SalesPage = lazy(()=> import('../features/sales/pages/SalesPage'))
const SalesHistory = lazy(()=> import('../features/sales/pages/SalesHistoryPage'))

const Expenses = lazy(()=> import('../features/expenses/pages/ExpensesPage'))
const ExpensesHistory = lazy(()=> import('../features/expenses/pages/ExpensesHistoryPage'))

const Customers = lazy(()=> import('../features/customers/pages/CustomersPage')) 
const AccountStatement = lazy(()=> import('../features/customers/pages/AccountStatementPage'))

const CashClose = lazy(()=> import('../features/cash-close/pages/CashClosePage'))

const SuspenseWrapper = ({children}: {children: React.ReactNode}) =>
    <Suspense fallback={<PageLoader />}> {children} </Suspense>
    


const router = createBrowserRouter([
    {
        path:'/',
        element: <AppLayout />,
        children: [
            {
                index: true,          //ruta "/" por defecto
                element: (<SuspenseWrapper> <HomePage /> </SuspenseWrapper>)
            },
            {
                path: 'sales',
                element: (<SuspenseWrapper> <SalesPage /> </SuspenseWrapper>) 
            },
            {
                path: 'sales/history',
                element: (<SuspenseWrapper> <SalesHistory/> </SuspenseWrapper>)
            },
            {
                path: 'expenses',
                element: (<SuspenseWrapper> <Expenses/> </SuspenseWrapper>)
            },
            {
                path: 'expenses/history',
                element: (<SuspenseWrapper> <ExpensesHistory/> </SuspenseWrapper>)
            },
            {
                path: 'customers',
                element: (<SuspenseWrapper> <Customers/> </SuspenseWrapper>)
            },
            {
                path: 'customers/account-statement',
                element: (<SuspenseWrapper> <AccountStatement/> </SuspenseWrapper>)
            },
            {
                path: 'cash-close',
                element: (<SuspenseWrapper> <CashClose/> </SuspenseWrapper>)
            }
        ]
    }
])

export const AppRouter = ()=>{
    return <RouterProvider router={router} />
}