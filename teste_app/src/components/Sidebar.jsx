import { NavLink, useLocation, Link } from 'react-router-dom'
import logo from '../assets/logo.png'

const links = [
  { to: '/app', label: 'Visão geral', iconClass: 'fa-solid fa-chart-line', end: true },
  { to: '/app/maquinas', label: 'Máquinas', iconClass: 'fa-solid fa-gears' },
  {
    to: '/app/manutencoes',
    label: 'Manutenções',
    iconClass: 'fa-solid fa-screwdriver-wrench',
  },
  {
    to: '/app/funcionarios',
    label: 'Funcionários',
    iconClass: 'fa-solid fa-users',
  },
  { to: '/app/custos', label: 'Custos', iconClass: 'fa-solid fa-coins' },
]

function Sidebar() {
  const location = useLocation()
  const showMaintenanceChildren =
    location.pathname.includes('/app/manutencoes') ||
    location.pathname.includes('/app/historico') ||
    location.pathname.includes('/app/agendamentos')

  return (
    <aside className="sidebar">
      <Link to="/" className="brand brand-with-logo">
        <img src={logo} alt="Logo Trackon" className="sidebar-logo" />
      </Link>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <div key={link.to}>
            <NavLink
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
            >
              <i className={`sidebar-link-icon ${link.iconClass}`} aria-hidden="true" />
              {link.label}
            </NavLink>
            {link.to === '/app/manutencoes' && showMaintenanceChildren && (
              <div className="sidebar-submenu">
                <NavLink
                  to="/app/manutencoes"
                  end
                  className={({ isActive }) =>
                    isActive ? 'sidebar-sublink active' : 'sidebar-sublink'
                  }
                >
                  Todas
                </NavLink>
                <NavLink
                  to="/app/historico"
                  className={({ isActive }) =>
                    isActive ? 'sidebar-sublink active' : 'sidebar-sublink'
                  }
                >
                  Histórico
                </NavLink>
                <NavLink
                  to="/app/agendamentos"
                  className={({ isActive }) =>
                    isActive ? 'sidebar-sublink active' : 'sidebar-sublink'
                  }
                >
                  Agendamentos
                </NavLink>
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
