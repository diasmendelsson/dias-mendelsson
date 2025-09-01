import styles from './contato.module.css'

export default function Contato(){
    
    return(
        <main className={styles.main} >
        
        <div className={styles.tit}>
        <div className={styles.quadrado}></div>
        <h1>Contato</h1>
      </div>

        <div className={styles.contato_form}>

            <form>

                <div className={styles.label_form}> 
                <label>Nome
                    <input required type='text' name='nome' />
                </label>

                <label>Sobrenome
                    <input required  type='text' name='sobrenome' />
                </label>
                </div>

                <div className={styles.label_email}> 
                <label>Email
                    <input required  type='email' name='email' />
                </label>
                </div>

                <div className={styles.label_email}> 
                <label>Assunto
                    <input required  type='text' name='assunto' />
                </label>
                </div>

                <div className={styles.label_mensagem}> 
                <label>Mensagem
                    <textarea required  type='text' name='assunto' />
                </label>
                </div>

                <button className={styles.btn}>ENVIAR</button>

            </form>

        </div>

       </main>
    )
}