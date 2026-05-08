import { useState } from 'react'
import { Link } from 'react-router-dom'

const employees = [
  ['Samuel Santana', 'Supervisor de manutenção', 'Geral'],
  ['Luiz Marcelino', 'Tecnico de manutenção', 'Montagem'],
  ['Enzo', 'Técnico de manutenção', 'Montagem'],
  ['Matheus Froés', 'Técnico de manutenção', 'Usinagem'],
]

function EmployeesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setIsModalOpen(false)
  }

  return (
    <section className="section">
      <h2 className="profile-page-title">Organização da equipe e gerenciamento de funcionários.</h2>
      <div className="table-panel">
        <div className="table-header">
          <input className="search" placeholder="Buscar funcionário..." />
          <button
            type="button"
            className="btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            + Novo funcionário
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Cargo</th>
              <th>Setor</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee[0]}>
                <td>{employee[0]}</td>
                <td>{employee[1]}</td>
                <td>{employee[2]}</td>
                <td>
                  <Link className="table-link" to="/app/perfil">
                    Ver
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div
          className="create-maintenance-overlay"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="create-maintenance-modal employee-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="create-maintenance-close"
              aria-label="Fechar"
              onClick={() => setIsModalOpen(false)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>

            <h3>Adicionar funcionário</h3>

            <form onSubmit={handleSubmit}>
              <div className="create-maintenance-col">
                <label>
                  <span>Nome completo:</span>
                  <input type="text" placeholder="Nome e sobrenome" required />
                </label>
                <label>
                  <span>Cargo:</span>
                  <input type="text" placeholder="Ex.: Técnico de manutenção" required />
                </label>
                <label>
                  <span>Setor:</span>
                  <input type="text" placeholder="Ex.: Montagem" required />
                </label>
                <label>
                  <span>Data de nascimento:</span>
                  <input type="date" required />
                </label>
                <label>
                  <span>E-mail:</span>
                  <input type="email" placeholder="email@empresa.com" required />
                </label>
                <label>
                  <span>Telefone:</span>
                  <input type="tel" placeholder="00 00000-0000" required />
                </label>
                <label>
                  <span>Senha do perfil:</span>
                  <input type="password" placeholder="Defina uma senha" required />
                </label>
              </div>

              <div className="employee-modal-actions">
                <button
                  type="button"
                  className="btn-secondary-solid"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}

export default EmployeesPage
