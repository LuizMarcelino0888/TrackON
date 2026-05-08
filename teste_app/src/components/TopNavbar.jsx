import { Link, useLocation } from 'react-router-dom'

const pageTitles = [
  { match: '/app/maquinas/detalhe', title: 'Detalhes da máquina' },
  { match: '/app/maquinas', title: 'Máquinas' },
  { match: '/app/manutencoes/detalhe', title: 'Detalhes da manutenção' },
  { match: '/app/manutencoes', title: 'Manutenções' },
  { match: '/app/historico', title: 'Histórico' },
  { match: '/app/agendamentos', title: 'Agendamentos' },
  { match: '/app/funcionarios', title: 'Funcionários' },
  { match: '/app/custos', title: 'Custos' },
  { match: '/app/notificacoes', title: 'Notificações' },
  { match: '/app/perfil', title: 'Perfil' },
  { match: '/app', title: 'Painel' },
]

function getPageTitle(pathname) {
  const match = pageTitles.find((item) => pathname.startsWith(item.match))
  return match?.title ?? 'Painel'
}

function TopNavbar() {
  const { pathname } = useLocation()
  const title = getPageTitle(pathname)

  return (
    <header className="dashboard-topbar">
      <div className="topbar-title-wrap">
        <h1>{title}</h1>
      </div>
      <div className="dashboard-actions">
        <Link
          to="/app/notificacoes"
          className="icon-link topbar-icon-btn"
          aria-label="Notificações"
        >
          <i className="fa-regular fa-bell" aria-hidden="true" />
        </Link>
        <Link to="/app/perfil" className="icon-link topbar-icon-btn" aria-label="Perfil">
          <i className="fa-regular fa-user" aria-hidden="true" />
        </Link>
      </div>
    </header>
  )
}

export default TopNavbar
