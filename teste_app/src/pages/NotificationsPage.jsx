import { Link } from 'react-router-dom'
import { maintenanceData } from '../data/maintenanceData'

function parseDateBr(str) {
  const [d, m, y] = str.split('/').map(Number)
  return new Date(y, m - 1, d)
}

function isUpcoming(item) {
  if (item.status === 'Concluida') return false
  return item.status === 'Agendada' || item.status === 'Em andamento'
}

function NotificationsPage() {
  const upcoming = maintenanceData
    .filter(isUpcoming)
    .sort((a, b) => parseDateBr(b.date) - parseDateBr(a.date))

  return (
    <section className="section notifications-page">
      <h2 className="profile-page-title">Próximas manutenções e intervenções programadas. Acompanhe as datas e
        acesse o detalhe quando necessário.</h2>
      

      {upcoming.length === 0 ? (
        <p className="notifications-empty">
          Não há manutenções futuras pendentes no momento.
        </p>
      ) : (
        <ul className="notifications-list">
          {upcoming.map((item) => (
            <li key={`${item.id}-${item.date}`}>
              <article className="notification-card">
                <div className="notification-card-main">
                  <strong>{item.machine}</strong>
                  <span>
                    Setor: {item.sector} · ID {item.id}
                  </span>
                  <span
                    className={
                      item.status === 'Em andamento'
                        ? 'status-progress'
                        : 'status-scheduled'
                    }
                  >
                    {item.status}
                  </span>
                </div>
                <div className="notification-card-meta">
                  <span className="notification-card-date">{item.date}</span>
                  <Link className="table-link" to="/app/manutencoes/detalhe">
                    Ver
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default NotificationsPage
