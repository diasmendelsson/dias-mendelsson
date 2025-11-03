import styles from './footer.module.css'
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

export default function Footer(){
    return (
        <footer className={styles.footer}>
           <div className={styles.text_p}>
              <p>© 2024 por Mendelsson Dias.</p>
              <p>Criado com ❤️</p>
           </div>

           <div className={styles.text_rede}>

            <div className={styles.tel}>

                <p className={styles.tel_text}>Telefone</p>
                <p>(17) 99671-6891</p>

            </div>

            <div>

             <p className={styles.tel_text}>Email</p>
             <p>mendersson@hotmail.com</p>
                
            </div>

            <div className={styles.rede}>

            <p className={styles.tel_text}>Redes sociais</p>

            <a href="https://github.com/diasmendelsson"  target="_blank"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/mendelsson-dias/"  target="_blank"><FaLinkedinIn /></a>
            <a href="https://www.instagram.com/diasmendelsson1/"  target="_blank"><FaInstagram /></a>                
            </div>

           </div>
        </footer>
    )
}