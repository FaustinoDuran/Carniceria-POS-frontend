import { useNavigate } from 'react-router-dom';
import { ShoppingCart, TrendingDown, Users, FileText, Receipt, CreditCard, DollarSign } from 'lucide-react';
import type { MenuItem } from '../types';
import styles from './HomePage.module.css';

function HomePage() {
    const navigate = useNavigate();
    
    const menuItems: MenuItem[] = [
        {
            id: 1,
            title: 'Registrar Venta',
            description: 'Escanear productos y procesar ventas',
            icon: ShoppingCart,
            iconColor: 'var(--color-rojo-claro)',
            path: '/sales'
        },
        {
            id: 2,
            title: 'Registrar Gasto',
            description: 'Registrar gastos y egresos',
            icon: TrendingDown,
            iconColor: 'var(--color-rojo-claro)',
            path: '/expenses'
        },
        {
            id: 3,
            title: 'Clientes',
            description: 'Gestionar clientes y cuenta corriente',
            icon: Users,
            iconColor: 'var(--color-azul)',
            path: '/customers'
        },
        {
            id: 4,
            title: 'Lista de Ventas',
            description: 'Ver historial de ventas con filtros',
            icon: FileText,
            iconColor: 'var(--color-verde-claro)',
            path: '/sales/history'
        },
        {
            id: 5,
            title: 'Lista de Gastos',
            description: 'Ver historial de gastos con filtros',
            icon: Receipt,
            iconColor: 'var(--color-naranja)',
            path: '/expenses/history'
        },
        {
            id: 6,
            title: 'Cuentas Corrientes',
            description: 'Gestionar deudas de clientes',
            icon: CreditCard,
            iconColor: 'var(--color-morado)',
            path: '/customers/account-statement'
        },
        {
            id: 7,
            title: 'Cierre de Caja',
            description: 'Cerrar caja y ver resumen',
            icon: DollarSign,
            iconColor: 'var(--color-verde-claro)',
            path: '/cash-close'
        }
    ];
    
    return (
        <div className={styles.container}>
            <div className={styles.grid}>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <div 
                            key={item.id}
                            className={styles.card}
                            onClick={() => navigate(item.path)}
                        >
                            <div 
                                className={styles.iconContainer} 
                                style={{ backgroundColor: item.iconColor }}
                            >
                                <Icon size={28} color="white" />
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.title}>{item.title}</h3>
                                <p className={styles.description}>{item.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default HomePage;