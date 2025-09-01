import styles from "./curriculo.module.css";

export default function Curriculo() {
  return (
    <main className={styles.main}>
      <div className={styles.tit}>
        <div className={styles.quadrado}></div>
        <h1>Currículo</h1>
      </div>

      <div className={styles.exp_btn}>
        <h2>Experiência</h2>
        <a href="/curriculo.pdf" download className={styles.btn}>BAIXAR CV</a>
      </div>

      <div className={styles.container}>

        <section className={styles.section}>

          <div className={styles.descricao}>
            <span className={styles.s1}>2021 - ATUAL</span>
            <span className={styles.s2}>Gerente Técnico </span>
            <span className={styles.s3}>Fibra Prime Serviços de Telecomunicações</span>
            <span className={styles.s3}>Cedral - SP</span>
          </div>

          <div className={styles.description_curr}>
            <p>
              • Atendimento e suporte técnico a clientes residenciais e empresariais.
                Abertura, análise e encaminhamento de ordens de serviço para equipes de
                campo.

            </p>
            <p>
              • Monitoramento de redes, identificação e resolução de problemas.
                Configuração e manutenção de equipamentos de rede (roteadores, ONU,
                OLTs)
            </p>
            <p>
              •Experiência em campo com instalação e manutenção de redes ópticas e
              metálicas.
            </p>
            <p>
              • Análise de performance de rede e diagnóstico de falhas.
            </p>
          </div>
        
        </section>

    
      </div>

      <div className={styles.container}>
        <div className={styles.tit2}>
          <h1>Formação</h1>
        </div> 

        <section className={styles.section}>

          <div className={styles.descricao}>
            <span className={styles.s1}>2024 - 2026</span>
            <span className={styles.s2}>Centro Universitário Leonardo da Vinci</span>
            <span className={styles.s3}>Tecnólogo - Análise e Desenvolvimento de Sistemas</span>
            <span className={styles.s3}>São José do Rio Preto - SP</span>
          </div>

          <div  className={styles.description_curr}>

          <p>
            Atualmente estou cursando Análise e Desenvolvimento de Sistemas, uma
            área que combina conhecimentos em programação, design de software e
            gestão de projetos.
          </p>
          <p>Ao longo do meu curso, tenho adquirido
            habilidades técnicas em linguagens de programação como Java, C#,
            Python e JavaScript, além de estar sendo exposto a conceitos
            avançados em bancos de dados, arquitetura de sistemas e segurança da
            informação.
            </p>
          <p>
            Estou desenvolvendo competências essenciais em análise
            de requisitos, resolução de problemas e trabalho em equipe,
            essenciais para o desenvolvimento eficaz de soluções de software.
          </p>
          <p>
            Minha graduação em Análise e Desenvolvimento de Sistemas está me
            preparando para enfrentar desafios complexos no campo da tecnologia
            da informação e contribuir de forma significativa para projetos de
            desenvolvimento de software em ambientes profissionais.
          </p>

          </div>
        </section>
    
      </div>

      <div className={styles.container}>
        <section className={styles.section2}>
         
            <h2>Habilidades profissionais</h2>

            <div className={styles.habilidades}>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>HTML/CSS</p>
              </div>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>JavaScript</p>
              </div>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>Frameworks e Bibliotecas</p>
              </div>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>Versionamento de Código</p>
              </div>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>Conceitos de Design Responsivo</p>
              </div>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>Conhecimentos em SEO</p>
              </div>

              <div className={styles.hab_div}>
              
              <div className={styles.quadra}></div>
              <p>Conhecimentos em UX/UI</p>
              </div>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>Ferramentas de Desenvolvimento</p>
              </div>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>Fundamentos de Backend</p>
              </div>

              <div className={styles.hab_div}>
              <div className={styles.quadra}></div>
              <p>Comunicação e Trabalho em Equipe</p>
              </div>

            </div>
           

         
        </section>
      </div>
    </main>
  );
}
