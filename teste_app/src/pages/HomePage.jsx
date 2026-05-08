import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import logo from '../assets/logo.png'
import banner from '../assets/banner.png'
import { HashLink } from 'react-router-hash-link'
import { useEffect, useState } from 'react'


const cards = [
  {
    title: 'Máquinas',
    text: 'Cadastro completo, status em tempo real e histórico dos equipamentos.',
    iconClass: 'fa-solid fa-gears',
  },
  {
    title: 'Manutenções',
    text: 'Agendamento, execução e histórico de intervenções.',
    iconClass: 'fa-solid fa-screwdriver-wrench',
  },
  {
    title: 'Alertas preventivos',
    text: 'Notificações inteligentes para evitar falhas e perdas.',
    iconClass: 'fa-solid fa-chart-line',
  },
  {
    title: 'Relatórios e métricas',
    text: 'Dashboards e dados para decisões baseadas em indicadores.',
    iconClass: 'fa-solid fa-chart-line',
  },
]

function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true')
  }, [])

  const accessLink = isLoggedIn ? '/app' : '/login'

  return (
    <div className="page page-home">
      <header className="topbar">
         <img src={logo} alt="Logo Trackon" className="sidebar-logo" />
        <nav>
          <HashLink smooth to="/#recursos">
  Recursos
</HashLink>
          <HashLink smooth to="/#como-funciona">
  Como funciona
</HashLink>

          <HashLink smooth to="/#ajuda">
  Ajuda
</HashLink>
          <Link to={accessLink} className="btn-primary">
            Acessar
          </Link>
        </nav>
      </header>

      <section
        className="hero"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <section class="contato">
  <div class="contato-container">
    
    <h2>Comece a usar na sua empresa</h2>
    
    <p class="contato-texto">
      Para utilizar a plataforma, é necessário criar uma conta corporativa.
      Nossa equipe realiza a configuração inicial para adaptar o sistema à sua operação.
    </p>

    <p class="contato-subtexto">
      Entre em contato e tenha um ambiente pronto para gerenciar máquinas,
      manutenções, funcionários e custos desde o primeiro acesso.
    </p>

    <button class="btn-contato">
      Solicitar acesso
    </button>

  </div>
</section>
      <section className="resource-section" id='recursos'>
        <h2>Recursos da plataforma</h2>
        <div className="card-grid">
          {cards.map((card) => (
            <article key={card.title} className="resource-card">
              <div className="resource-card-header">
                <i className={`resource-icon ${card.iconClass}`} aria-hidden="true" />
                <h3>{card.title}</h3>
              </div>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

          <section className="info-section">
        <div className="container">
          <div className="info-block" id="como-funciona">
            <h2>Como funciona</h2>
            <p>
              Nosso sistema foi desenvolvido para centralizar e organizar todo o
              processo de manutenção de equipamentos, evitando perda de
              informação e falhas por falta de controle.
            </p>
            <p>
              A plataforma apresenta tabelas completas com o histórico de
              manutenções realizadas, permitindo visualizar datas,
              responsáveis, custos e intervenções feitas em cada equipamento.
              Além disso, é possível acompanhar manutenções agendadas,
              garantindo que nenhuma tarefa preventiva seja esquecida.
            </p>
            <p>
              Cada manutenção pode ser gerenciada de forma detalhada,
              incluindo:
            </p>
            <ul>
              <li>Materiais necessários</li>
              <li>Ferramentas utilizadas</li>
              <li>Funcionários responsáveis</li>
              <li>Descrição clara do que deve ser executado</li>
            </ul>
            <p>
              Isso permite não só organizar o trabalho, mas também padronizar
              processos e reduzir erros operacionais. O acompanhamento em tempo
              real facilita a tomada de decisões e evita retrabalho ou paradas
              inesperadas.
            </p>
          </div>

          <div className="info-block" id="ajuda">
            <h2>Ajuda</h2>
            <p>
              Para utilizar a plataforma, é necessário criar uma conta corporativa vinculada à sua empresa.
Esse processo não é automático: fazemos uma configuração inicial para garantir que o sistema esteja alinhado com sua operação.
</p>
            <p>
Durante a criação da conta, são definidos:
</p>
<ul>
  <li>Estrutura da empresa e setores</li>
  <li>Tipos de equipamentos</li>
  <li>Fluxo de manutenções</li>
  <li>Permissões de usuários</li>
</ul>
<p>
Isso garante que você não comece com um sistema vazio ou mal configurado, evitando erros desde o início.
</p>
<p>
Após a ativação, sua equipe já pode acessar a plataforma e começar a gerenciar máquinas, manutenções, funcionários e custos de forma organizada.
            </p>
            <p>
              Caso precise de suporte adicional, confira os contatos no final da
              página e mantenha seus dados de equipamentos sempre atualizados.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage
