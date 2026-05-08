import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'

const performedMaintenances = [
  ['001', 'Guilhotina Industrial', 'Produção', 'Concluida', '20/02/2026'],
  ['001', 'Maquina de Corte a Laser', 'Produção', 'Concluida', '11/02/2026'],
  ['001', 'Fresadora CNC', 'Produção', 'Concluida', '28/01/2026'],
  ['001', 'Torno CNC', 'Produção', 'Concluida', '09/12/2025'],
  ['001', 'Guilhotina Industrial', 'Produção', 'Concluida', '31/11/2025'],
]

function ProfilePage() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('isLoggedIn')
    navigate('/')
  }

  return (
    <section className="section">
      <h2 className="profile-page-title">Perfil</h2>

      <article className="panel profile-card">
        <div className="profile-person">
          <div className="profile-avatar" aria-hidden="true" />
          <div className="profile-person-text">
            <h3>Samuel Santana</h3>
            <p>Supervisor de manutenção</p>
            <p className="muted-text">Setor: Usinagem</p>
            <p className="muted-text">Santos-SP</p>
            <p className="muted-text">E-mail: samuel67@gmail.com</p>
            <p className="muted-text">Telefone: 13 99888-7766</p>
            <div className="profile-action-group">
              <button type="button" className="btn-primary profile-edit-btn">
                <i className="fa-regular fa-pen-to-square" aria-hidden="true" />
                Editar perfil
              </button>
              <button
                type="button"
                className="logout-btn profile-edit-btn"
                onClick={handleLogout}
              >
                Sair
              </button>
            </div>
          </div>
        </div>

        <div className="profile-company">
          <p className="muted-text">Empresa:</p>
          <div className="profile-company-header">
            <img
              src={logo}
              alt=""
              className="profile-company-logo"
              width={44}
              height={44}
            />
            <h3>TrackON</h3>
          </div>
          <p className="company-address muted-text">
            Endereço: Rua Princesa Isabel, s/nº - Santos
          </p>
        </div>
      </article>

      <div className="table-panel profile-table-wrap">
        <h3>Manutenções atribuídas:</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Setor</th>
              <th>Status</th>
              <th>Data</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {performedMaintenances.map((item) => (
              <tr key={`${item[0]}-${item[1]}-${item[4]}`}>
                <td>{item[0]}</td>
                <td>{item[1]}</td>
                <td>{item[2]}</td>
                <td>
                  <span className="status-done">{item[3]}</span>
                </td>
                <td>{item[4]}</td>
                <td>
                  <Link className="table-link" to="/app/manutencoes/detalhe">
                    Ver
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ProfilePage
