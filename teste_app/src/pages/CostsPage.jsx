import { useMemo, useState } from 'react'

const monthTotals = [
  ['Setembro', 'R$ 3.400,00'],
  ['Outubro', 'R$ 1.200,00'],
  ['Novembro', 'R$ 4.800,00'],
  ['Dezembro', 'R$ 2.400,00'],
  ['Janeiro', 'R$ 3.100,00'],
  ['Fevereiro', 'R$ 5.000,00'],
]

const chartLabels = ['Set', 'Out', 'Nov', 'Dez', 'Jan', 'Fev']

const currentMonthCosts = [
  {
    machine: 'Prensa Hidráulica',
    type: 'Manutenção preventiva - 01/03/2026',
    total: '-R$ 575,00',
    items: [
      ['Graxa industrial', 'R$ 60,00'],
      ['Óleo hidráulico ISO 46 (20L)', 'R$ 450,00'],
      ['Água destilada para bateria', 'R$ 15,00'],
      ['Spray limpa-contato', 'R$ 40,00'],
    ],
  },
  {
    machine: 'Empilhadeira Elétrica',
    type: 'Manutenção preventiva - 24/02/2026',
    total: '-R$ 720,00',
    items: [
      ['Bateria tracionária (manutenção)', 'R$ 120,00'],
      ['Óleo hidráulico ISO 32 (15L)', 'R$ 320,00'],
      ['Filtro hidráulico', 'R$ 80,00'],
      ['Spray limpa-contato', 'R$ 40,00'],
    ],
  },
  {
    machine: 'Torno Mecânico',
    type: 'Manutenção preventiva - 18/02/2026',
    total: '-R$ 650,00',
    items: [
      ['Óleo lubrificante (10L)', 'R$ 200,00'],
      ['Graxa industrial', 'R$ 60,00'],
      ['Correia de transmissão', 'R$ 150,00'],
      ['Fluido de corte', 'R$ 90,00'],
    ],
  },
  {
    machine: 'Guilhotina Industrial',
    type: 'Manutenção corretiva - 12/02/2026',
    total: '-R$ 890,00',
    items: [
      ['Lâmina de corte', 'R$ 520,00'],
      ['Fluido de refrigeração', 'R$ 120,00'],
      ['Parafusos e porcas', 'R$ 85,00'],
    ],
  },
  {
    machine: 'Compressor de Ar',
    type: 'Manutenção preventiva - 08/02/2026',
    total: '-R$ 340,00',
    items: [
      ['Filtro de ar', 'R$ 95,00'],
      ['Óleo lubrificante', 'R$ 110,00'],
      ['Vedação', 'R$ 45,00'],
    ],
  },
  {
    machine: 'Fresadora CNC',
    type: 'Manutenção preventiva - 05/02/2026',
    total: '-R$ 1.120,00',
    items: [
      ['Refrigeração do spindle', 'R$ 480,00'],
      ['Sensor de posição', 'R$ 320,00'],
      ['Limpeza técnica', 'R$ 180,00'],
    ],
  },
]

const ROWS_PER_PAGE = 2

function CostsPage() {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(
    1,
    Math.ceil(currentMonthCosts.length / ROWS_PER_PAGE)
  )

  const visibleCosts = useMemo(() => {
    const start = (currentPage - 1) * ROWS_PER_PAGE
    return currentMonthCosts.slice(start, start + ROWS_PER_PAGE)
  }, [currentPage])

  return (
    <section className="section costs-page">
      <h2 className="profile-page-title">Acompanhamento dos gastos com manutenção.</h2>
      <div className="costs-top-grid">
        <article className="panel">
          <span className="costs-label">Custos totais:</span>
          <h3 className="big-number">R$ 5.000,00</h3>
          <p className="costs-trend">+8,4% em relação ao mês anterior</p>
        </article>

        <article className="panel">
          <span className="costs-label">Custos por setor:</span>
          <div className="sector-list">
            <div>
              <span>Logística</span>
              <strong>R$ 1.200,00</strong>
            </div>
            <div>
              <span>Produção</span>
              <strong>R$ 2.000,00</strong>
            </div>
            <div>
              <span>Montagem</span>
              <strong>R$ 1.800,00</strong>
            </div>
          </div>
        </article>
      </div>

      <div className="costs-content-grid">
        <div className="cost-cards">
          <h3 className="costs-section-heading">
            Gastos por manutenção este mês:
          </h3>
          {visibleCosts.map((cost) => (
            <article className="panel cost-item" key={`${cost.machine}-${cost.type}`}>
              <div className="cost-item-head">
                <div>
                  <strong>{cost.machine}</strong>
                  <p className="muted-text">{cost.type}</p>
                </div>
                <span className="cost-pill">{cost.total}</span>
              </div>
              <ul className="material-list">
                {cost.items.map((item) => (
                  <li key={`${cost.machine}-${item[0]}`}>
                    <span>{item[0]}</span>
                    <strong>{item[1]}</strong>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <div className="table-pagination costs-pagination">
            <button
              type="button"
              aria-label="Página anterior"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                className={page === currentPage ? 'active' : ''}
                aria-label={`Página ${page}`}
                aria-current={page === currentPage ? 'page' : undefined}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              aria-label="Próxima página"
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
            >
              &gt;
            </button>
          </div>
        </div>

        <aside className="costs-right">
          <article className="panel costs-chart-panel">
            <h3>Últimos meses:</h3>
            <div className="bars bars-costs">
              <span style={{ height: '58%' }} />
              <span style={{ height: '25%' }} />
              <span style={{ height: '74%' }} />
              <span style={{ height: '42%' }} />
              <span style={{ height: '53%' }} />
              <span style={{ height: '85%' }} />
            </div>
            <div className="cost-bar-labels">
              {chartLabels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </article>

          <div className="month-grid">
            {monthTotals.map((month) => (
              <article className="panel month-card" key={month[0]}>
                <span>{month[0]}</span>
                <strong>{month[1]}</strong>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

export default CostsPage
