import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const machines = [
  ['001', 'Prensa Hidraulica', 'Produção', 'Ativa', '04/02/2026'],
  ['002', 'Torno CNC', 'Montagem', 'Ativa', '04/02/2026'],
  ['003', 'Esteira Transportadora', 'Montagem', 'Ativa', '04/02/2026'],
  ['004', 'Guilhotina Industrial', 'Montagem', 'Ativa', '04/02/2026'],
  ['005', 'Prensa Hidraulica', 'Montagem', 'Parada', '04/02/2026'],
  ['006', 'Fresadora CNC', 'Produção', 'Ativa', '04/02/2026'],
  ['007', 'Empilhadeira', 'Logística', 'Ativa', '04/02/2026'],
  ['008', 'Torno Vertical', 'Usinagem', 'Ativa', '15/02/2026'],
  ['009', 'Injetora Plastica', 'Injeção', 'Alerta', '12/02/2026'],
  ['010', 'Compressor Ar', 'Utilidades', 'Ativa', '20/02/2026'],
  ['011', 'Calandra', 'Laminação', 'Ativa', '18/02/2026'],
  ['012', 'Dobradeira', 'Montagem', 'Parada', '16/02/2026'],
]

function MachinesPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const rowsPerPage = 7
  const totalPages = Math.ceil(machines.length / rowsPerPage)

  const paginatedMachines = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage
    return machines.slice(start, start + rowsPerPage)
  }, [currentPage])

  return (
    <section className="section">
      <h2 className="profile-page-title">Controle de maquinas e equipamentos.</h2>
      <div className="table-panel">
        <input className="search" placeholder="Buscar maquinas..." />
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Setor</th>
              <th>Status</th>
              <th>Ultima manutencao</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {paginatedMachines.map((machine) => (
              <tr key={machine[0]}>
                <td>{machine[0]}</td>
                <td>{machine[1]}</td>
                <td>{machine[2]}</td>
                <td>{machine[3]}</td>
                <td>{machine[4]}</td>
                <td>
                  <Link to="/app/maquinas/detalhe" className="table-link">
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
    </section>
  )
}

export default MachinesPage
