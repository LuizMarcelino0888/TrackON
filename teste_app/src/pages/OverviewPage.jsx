function OverviewPage() {
  return (
    <section className="section overview-page">
      <h2 className="profile-page-title">Resumo rápido dos dados e status do sistema.</h2>

      <div className="overview-highlight-row">
        <article className="highlight-card">
          <div className="highlight-card-top">
            <i className="fa-regular fa-calendar" aria-hidden="true" />
            <div>
              <p className="highlight-title">Próxima manutenção</p>
              <strong>Empilhadeira Elétrica</strong>
              <span>Preventiva</span>
            </div>
          </div>
          <div className="highlight-card-bottom">
            <span>01/03/2026</span>
            <span>Amanhã</span>
          </div>
        </article>

        <article className="highlight-list-card">
          <div className="highlight-list-item">
            <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
            <strong>0</strong>
            <span>máquina(s) com manutenção atrasada</span>
          </div>
          <div className="highlight-list-item">
            <i className="fa-regular fa-calendar" aria-hidden="true" />
            <strong>3</strong>
            <span>manutenção(ões) programadas esta semana</span>
          </div>
          <div className="highlight-list-item">
            <i className="fa-solid fa-wrench" aria-hidden="true" />
            <strong>1</strong>
            <span>manutenções em andamento</span>
          </div>
        </article>
      </div>

      <div className="metric-grid metric-grid-overview">
        <div className="metric-card metric-card-overview">
          <span>MÁQUINAS ATIVAS:</span>
          <strong>13</strong>
        </div>
        <div className="metric-card metric-card-overview">
          <span>MANUTENÇÕES ESSE MÊS:</span>
          <strong>5</strong>
        </div>
        <div className="metric-card metric-card-overview">
          <span>MANUTENÇÕES PENDENTES</span>
          <strong>5</strong>
        </div>
        <div className="metric-card metric-card-overview">
          <span>CUSTO MENSAL:</span>
          <strong>R$ 5.000,00</strong>
        </div>
      </div>

      <div className="panel-grid overview-bottom-grid">
        <div className="panel overview-bar-panel">
          <h3>Manutenções por mês</h3>
          <div className="bars bars-overview">
            <span style={{ height: '28%' }} />
            <span style={{ height: '67%' }} />
            <span style={{ height: '44%' }} />
            <span style={{ height: '49%' }} />
            <span style={{ height: '78%' }} />
            <span style={{ height: '42%' }} />
          </div>
          <div className="bar-labels">
            <span>Jan</span>
            <span>Fev</span>
            <span>Mar</span>
            <span>Abr</span>
            <span>Mai</span>
            <span>Jun</span>
          </div>
        </div>

        <div className="panel overview-status-panel">
          <h3>Status das máquinas</h3>
          <div className="circle-wrap">
            <div className="circle" />
          </div>
          <div className="status-legend">
            <span>
              <i className="dot dot-active" /> Ativa
            </span>
            <span>
              <i className="dot dot-stop" /> Parada
            </span>
            <span>
              <i className="dot dot-pending" /> Manutenção pendente
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OverviewPage
