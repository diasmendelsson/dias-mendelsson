'use client'
import styles from './header.module.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Turn as Hamburger } from 'hamburger-react';
import Image from 'next/image';


export default function Header(){

  
    
    const pathname = usePathname();
    const [isOpen, setOpen] = useState(false);

    const closeMenu = () => {
        setOpen(false);
    };


    return (
        
        <header className={styles.header_menu}>

            <div className={styles.logo}>
                
                <Link className={styles.link} href='/'>
                    <div className={styles.test}>
                    <div className={styles.quadrado}></div>
                    <h1 className={styles.md}>MD</h1>
                    </div>
                <Image className={styles.svg} src='/barra.svg' width={6} height={19}/>
                <p>DESENVOLVEDOR WEB</p>
                </Link>
            </div>

            <span
            className={styles.hamburger}>

                <Hamburger 
                
                toggled={isOpen} toggle={setOpen}
                rounded
            />
            </span>

            
            <nav className={ `${styles.nav} ${isOpen ? styles.open : ''}`}>

            <ul className={styles.nav_ul}>
                <li>
                    <Link onClick={closeMenu} className={pathname === '/' ? styles.active :  ''} href='/' >SOBRE MIM</Link>
                </li>
                <li>
                    <Link onClick={closeMenu} className={pathname === '/sobre/curriculo' ? styles.active : '' } href='/sobre/curriculo'>CURRÍCULO</Link>
                </li>
                <li>
                  
                    <Link onClick={closeMenu} className={pathname === '/sobre/projetos' ? styles.active : ''} href='/sobre/projetos'>PROJETOS</Link>
                </li>
                <li>
                    
                    <Link onClick={closeMenu} className={pathname === '/sobre/contato' ? styles.active : '' } href='/sobre/contato'>CONTATO</Link>
                </li>
            </ul>


        </nav>

        </header>
    )
}