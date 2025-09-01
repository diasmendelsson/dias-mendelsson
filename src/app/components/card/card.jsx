import styles from "./card.module.css";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

export default function Card() {

  return (

    <div className={styles.container}>
      
      <div className={styles.card}>
        <Image
          className={styles.avatar}
          src="/perfilMobile.png"
          width={205}
          height={205}
        />

        <Image
          className={styles.avatar2}
          src="/perfilMobile.png"
          width={120}
          height={120}
        />

        <h1 className={styles.tit}>
          Mendelsson <br />
          Dias
        </h1>

        <div className={styles.traco}></div>

        <p>DESENVOLVEDOR WEB</p>

        <div className={styles.redes}>
          <a href="https://github.com/diasmendelsson"  target="_blank">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/mendelsson-dias/"  target="_blank">
            <FaLinkedinIn />
          </a>
          <a  href="https://www.instagram.com/diasmendelsson1/"  target="_blank">
            <FaInstagram />
          </a>
        </div>
      </div>

      <div className={styles.card2}>
        <p className={styles.Ola}>Olá</p>

        <p className={styles.perfil}>Meu perfil e meus projetos</p>

        <div className={styles.btn}>
          <Link href="/sobre/curriculo" className={styles.btn1}>
            CURRÍCULO
          </Link>
          <Link href="/sobre/projetos" className={styles.btn2}>
            PROJETOS
          </Link>
        </div>

        <p className={styles.description}>
          Sou um desenvolvedor web apaixonado por criar soluções digitais
          inovadoras. Com conhecimento em HTML, CSS e JavaScript, estou pronto
          para transformar ideias em realidade.
        </p>
     
      </div>
    </div>
  );
}
