import {Outlet} from 'react-router-dom'
import Navbar from './Navbar'
import styles from './AppLayout.module.css'

const AppLayout = () => {
    return (
        <div className={styles.container}>
            <Navbar />    
        <main className={styles.main}>
            <Outlet />
        </main>
        </div>
    )
}

export default AppLayout;