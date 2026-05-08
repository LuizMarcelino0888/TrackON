import { useMemo, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { maintenanceData } from '../data/maintenanceData'

function statusClass(status) {
  if (status === 'Concluida') return 'status-done'
  if (status === 'Em andamento') return 'status-progress'
  return 'status-scheduled'
}

function filterByType(items, type) {
  if (type === 'historico') {
    return items.filter((item) => item.status === 'Concluida')
  }

  if (type === 'agendamentos') {
    return items.filter(
      (item) => item.status === 'Em andamento' || item.status === 'Agendada'
    )
  }

  return items
}

function MaintenanceListPage({ type = 'todas', title = 'Manutenções' }) {
  const [currentPage, setCurrentPage] = useState(1)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const rowsPerPage = 7

  const filtered = useMemo(() => filterByType(maintenanceData, type), [type])
  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage))

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage
    return filtered.slice(start, start + rowsPerPage)
  }, [filtered, currentPage])

  return (
    <section className="section">
      <div className="title-row">
        <h2 className='profile-page-title'>Gestão de intervenções e histórico técnico.</h2>
        <button
          type="button"
          className="btn-primary"
          onClick={() => setIsCreateModalOpen(true)}
        >
          Nova manutenção +
        </button>
      </div>

      <div className="table-panel">
        <div className="maintenance-controls">
          <input className="search" placeholder="Buscar máquinas..." />
          <div className="maintenance-tabs">
            <NavLink
              to="/app/manutencoes"
              end
              className={({ isActive }) => (isActive ? 'tab-link active' : 'tab-link')}
            >
              Todos
            </NavLink>
            <NavLink
              to="/app/historico"
              className={({ isActive }) => (isActive ? 'tab-link active' : 'tab-link')}
            >
              Histórico
            </NavLink>
            <NavLink
              to="/app/agendamentos"
              className={({ isActive }) => (isActive ? 'tab-link active' : 'tab-link')}
            >
              Agendamentos
            </NavLink>
          </div>
        </div>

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
            {paginated.map((item) => (
              <tr key={`${item.id}-${item.date}`}>
                <td>{item.id}</td>
                <td>{item.machine}</td>
                <td>{item.sector}</td>
                <td>
                  <span className={statusClass(item.status)}>{item.status}</span>
                </td>
                <td>{item.date}</td>
                <td>
                  <Link to="/app/manutencoes/detalhe" className="table-link">
                    Ver
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-pagination">
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            &lt;
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={page === currentPage ? 'active' : ''}
              >
                {page}
              </button>
            )
          )}
          <button
            type="button"
            onClick={() =>
              setCurrentPage((prev) => Math.min(totalPages, prev + 1))
            }
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>
        </div>
      </div>

      {isCreateModalOpen && (
        <div className="create-maintenance-overlay" onClick={() => setIsCreateModalOpen(false)}>
          <div
            className="create-maintenance-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="create-maintenance-close"
              aria-label="Fechar"
              onClick={() => setIsCreateModalOpen(false)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>

            <h3>Adicionar manutenção</h3>

            <div className="create-maintenance-grid">
              <div className="create-maintenance-col">
                <label>
                  <span>Máquina para manutenção:</span>
                  <select defaultValue="">
                    <option value="" disabled>
                      Selecione máquina
                    </option>
                    <option>Empilhadeira Elétrica</option>
                    <option>Prensa Hidráulica</option>
                    <option>Guilhotina Industrial</option>
                  </select>
                </label>

                <label>
                  <span>Descrição da manutenção:</span>
                  <textarea rows={4} placeholder="..." />
                </label>

                <label>
                  <span>Data da manutenção:</span>
                  <input type="date" defaultValue="2026-02-28" />
                </label>

                <label>
                  <span>Atribuir função à:</span>
                  <select defaultValue="">
                    <option value="" disabled>
                      Selecione um funcionário
                    </option>
                    <option>Samuel Santana</option>
                    <option>Matheus Fróes</option>
                  </select>
                </label>
              </div>

              <div className="create-maintenance-col">
                <h4>Checklist</h4>

                <div className="create-maintenance-inline-form">
                  <label>
                    <span>Adicionar categoria</span>
                    <input type="text" placeholder="Nome da categoria" />
                  </label>
                  <button type="button" className="btn-primary create-maintenance-inline-btn">
                    + Adicionar
                  </button>
                </div>

                <div className="create-maintenance-inline-form">
                  <label>
                    <span>Adicionar item</span>
                    <input type="text" placeholder="Nome do item" />
                  </label>
                  <label>
                    <select defaultValue="">
                      <option value="" disabled>
                        Selecione categoria
                      </option>
                      <option>1 - Sistema elétrico</option>
                    </select>
                  </label>
                  <button type="button" className="btn-primary create-maintenance-inline-btn">
                    + Adicionar
                  </button>
                </div>

                <div className="create-maintenance-added">
                  <strong>Checklist:</strong>
                                  <p className="create-maintenance-empty">Nenhuma adicionada ainda</p>

                  
                </div>
              </div>
            </div>

            <div className="create-maintenance-divider" />

            <div className="create-maintenance-footer-grid">
              <div className="create-maintenance-col">
                <h4>Materiais e ferramentas</h4>
                <label>
                  <span>Adicionar material ou ferramenta</span>
                  <input type="text" placeholder="Nome do item" />
                </label>
                <div className="create-maintenance-price-row">
                  <input type="text" placeholder="Preço: R$ 00,00" />
                  <button type="button" className="btn-primary create-maintenance-inline-btn">
                    + Adicionar
                  </button>
                </div>
              </div>

              <div className="create-maintenance-col">
                <h4>Materiais</h4>
                <ul className="create-maintenance-items">
                  <li>
                                    <p className="create-maintenance-empty">Nenhuma adicionada ainda</p>

                  </li>
                </ul>

                <h4>Ferramentas</h4>
                <p className="create-maintenance-empty">Nenhuma adicionada ainda</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default MaintenanceListPage
