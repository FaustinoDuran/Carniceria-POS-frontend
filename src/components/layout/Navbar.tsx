import {NavLink, useLocation } from 'react-router-dom';
import { Home, ShoppingCart, Wallet, Users, DollarSign,ChevronDown } from "lucide-react";
import { useState, useEffect, useRef} from 'react';
import styles from './Navbar.module.css';



const Navbar = () => {

    const navbarRef = useRef<HTMLElement>(null);

    const navLinkClass = ({ isActive } : {isActive : boolean} ) => isActive ? styles.activeLink : styles.link;
    const location = useLocation();
    
    const [openDropdown,setOpenDropdown] = useState <string | null> (null);
    
    const toggleDropdown = (name: string) => {
        setOpenDropdown(openDropdown === name ? null : name);
    };

    const isActiveSection = (path: string) => {
        return location.pathname.startsWith(path);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
            setOpenDropdown(null);
            }
        };

        if (openDropdown) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
        }, [openDropdown]);

    
    
    return (
        <nav className={styles.navbar} ref={navbarRef}>
            <div className={styles.navbarContent}>
                <div className={styles.brand}>POS Carnicería</div>
                
                <ul className={styles.menu}>
                    
                    <li>
                        <NavLink to="/" className={navLinkClass} onClick={() => setOpenDropdown(null)}>
                            <Home size={18} />
                            <span>Inicio</span>
                        </NavLink>
                    </li>
                    
                    <li className={styles.dropdownContainer}>
                        <button className={isActiveSection('/sales') ? styles.activeLink : styles.link} onClick={() => toggleDropdown('ventas')} >
                            <ShoppingCart size={18} />
                            <span>Ventas</span>
                            <ChevronDown 
                                className={openDropdown === 'ventas' ? styles.chevronOpen : ''}
                            />
                        </button>

                        {openDropdown === 'ventas' && (
                            <div className={styles.dropdownMenu}>
                            <NavLink to="/sales" onClick={() => setOpenDropdown(null)}>
                                Registrar
                            </NavLink>
                            <NavLink to="/sales/history" onClick={() => setOpenDropdown(null)}>
                                Historial
                            </NavLink>
                            </div>
                        )}
                        
                    </li>

                    <li className={styles.dropdownContainer}>
                        
                        <button className={isActiveSection('/expenses') ? styles.activeLink : styles.link} onClick={()=> toggleDropdown('gastos')}>
                            <Wallet size={18} />
                            <span>Gastos</span>
                            <ChevronDown className={openDropdown === 'gastos' ? styles.chevronOpen : ''}/>
                        </button>

                        {openDropdown === 'gastos' && (
                            <div className={styles.dropdownMenu}>
                                <NavLink to='/expenses' onClick={()=> setOpenDropdown(null)}>
                                    Registrar
                                </NavLink>
                                <NavLink to='/expenses/history' onClick={()=> setOpenDropdown(null)}>
                                    Historial
                                </NavLink>

                            </div>
                        )}
                    </li>
                    
                    
                    <li className={styles.dropdownContainer}>
                        <button className={isActiveSection('/customers') ? styles.activeLink : styles.link} onClick={()=> toggleDropdown('clientes')}>
                            <Users size={18} />
                            <span>Clientes</span>
                            <ChevronDown className={ openDropdown === 'clientes' ? styles.chevronOpen: '' }/>
                        </button>

                        {openDropdown === 'clientes' && (
                            <div className={styles.dropdownMenu}>
                                <NavLink to='/customers' onClick={()=> setOpenDropdown(null)}>
                                    Registrar
                                </NavLink>
                                <NavLink to='/customers/account-statement' onClick={()=> setOpenDropdown(null)}>
                                    Cuentas Corrientes
                                </NavLink>

                            </div>
                        )}
                    </li>

                
                    <li>
                        <NavLink to="/cash-close" className={navLinkClass} onClick={() => setOpenDropdown(null)}>
                            <DollarSign size={18} />
                            <span>Cierre</span>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar;