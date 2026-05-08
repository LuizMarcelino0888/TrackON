const maintenanceHistory = [
  ['004', 'Guilhotina Industrial', 'Produção', 'Concluída', '20/02/2026'],
  ['004', 'Guilhotina Industrial', 'Produção', 'Concluída', '20/12/2025'],
  ['004', 'Guilhotina Industrial', 'Produção', 'Concluída', '20/09/2025'],
  ['004', 'Guilhotina Industrial', 'Produção', 'Concluída', '20/06/2025'],
  ['004', 'Guilhotina Industrial', 'Produção', 'Concluída', '20/03/2025'],
]

function MachineDetailPage() {
  return (
    <section className="section machine-detail">
      <div className="machine-header">
        <article className="machine-summary panel">
          <div className="machine-summary-title">
            <div className="title-edit">
            <h2>Prensa Hidráulica</h2>
            <button className="icon-button" type="button" aria-label="Editar">
              <i className="fa-regular fa-pen-to-square" aria-hidden="true" />
            </button>
            </div>
          </div>
          <strong>Setor: Produção</strong>
          <p>
            Equipamento industrial que utiliza a pressão de um fluido
            (geralmente óleo) para gerar grande força, permitindo comprimir,
            moldar ou deformar materiais como metal, plástico e borracha com
            alta precisão.
          </p>
        </article>

        <aside className="next-maintenance">
          <p>
            Data da última manutenção: <strong>28/02/2026</strong>
          </p>
          <div className="next-maintenance-card">
            <span>Próxima manutenção</span>
            <strong>Prensa Hidráulica</strong>
            <small>04/03/2026 | 4 dias</small>
          </div>
        </aside>
      </div>

      <div className="table-panel">
        <h3>Histórico de manutenção:</h3>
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
            {maintenanceHistory.map((row, index) => (
              <tr key={`${row[0]}-${index}`}>
                <td>{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
                <td>
                  <span className="status-done">{row[3]}</span>
                </td>
                <td>{row[4]}</td>
                <td>Ver</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default MachineDetailPage
