import { useState } from 'react'

const checklistSteps = [
  {
    id: 1,
    title: '1 - Inspeção visual',
    items: [
      'Estrutura sem amassados aparentes',
      'Mangueiras sem vazamentos',
      'Parafusos externos sem folga',
      'Painel sem trincas',
      'Pintura e identificação legíveis',
    ],
  },
  {
    id: 2,
    title: '2 - Sistema elétrico',
    items: [
      'Estrutura do chassi sem rachaduras',
      'Cabos da bateria sem oxidação',
      'Conectores bem fixados',
      'Painel eletrônico funcionando',
      'Luzes indicadoras do painel',
    ],
  },
  {
    id: 3,
    title: '3 - Testes finais',
    items: [
      'Teste de freio executado',
      'Direção validada em baixa velocidade',
      'Acionamento de segurança testado',
      'Sem ruído anormal na operação',
      'Equipamento liberado para uso',
    ],
  },
]

const materialItems = [
  { label: 'Graxa industrial', price: 'R$ 60,00' },
  { label: 'Óleo hidráulico ISO 46 (20L)', price: 'R$ 450,00' },
  { label: 'Água destilada para bateria', price: 'R$ 15,00' },
  { label: 'Spray limpa-contato', price: 'R$ 40,00' },
]

const toolItems = [
  'Multímetro digital',
  'Engraxadeira manual',
  'Pistola de graxa',
  'Jogo de chaves combinadas',
]

function MaintenanceDetailPage() {
  const [stepIndex, setStepIndex] = useState(1)
  const [checkedItems, setCheckedItems] = useState({ '2-0': true })
  const [selectedMaterials, setSelectedMaterials] = useState({})
  const [selectedTools, setSelectedTools] = useState({})

  const currentStep = checklistSteps[stepIndex - 1]
  const isFirstStep = stepIndex === 1
  const isLastStep = stepIndex === checklistSteps.length

  function toggleChecklistItem(itemIndex) {
    const key = `${currentStep.id}-${itemIndex}`
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function toggleMaterial(label) {
    setSelectedMaterials((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  function toggleTool(label) {
    setSelectedTools((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  return (
    <section className="section maintenance-detail-page">
      <div className="maintenance-detail-header">
        <div>
          <div className="maintenance-title-row">
            <h2>Prensa Hidráulica</h2>
            <button type="button" className="icon-button" aria-label="Editar">
              <i className="fa-regular fa-pen-to-square" aria-hidden="true" />
            </button>
          </div>
          <p>
            <strong>Setor:</strong> Produção
          </p>
          <p className="muted-text">Ver histórico da máquina</p>
        </div>
        <div className="detail-header-right">
          <span className="status-progress">Em andamento</span>
          <p>
            Data da manutenção: <strong>28/02/2026</strong>
          </p>
        </div>
      </div>

      <div className="maintenance-cost-row">
        <aside className="panel estimated-cost compact-cost">
          <span>
            <i className="fa-solid fa-circle-dollar-to-slot" aria-hidden="true" /> Custo
            estimado:
          </span>
          <strong>R$ 565,00</strong>
        </aside>
      </div>

      <div className="maintenance-detail-grid">
        <div className="detail-left-column">
          <article className="panel maintenance-desc">
            <h3>Descrição da manutenção:</h3>
            <p>
              Realizar a verificação da bateria, sistema hidráulico, pneus e
              estrutura da empilhadeira, além de testar os dispositivos de
              segurança, garantindo que o equipamento opere de forma segura e
              adequada.
            </p>
          </article>

          <article className="panel maintenance-assignees">
            <h4 className="panel-subtitle">Atribuído a:</h4>
            <div className="people-list">
              <div>
                <strong>Luiz Araújo</strong>
                <span>Supervisor de manutenção</span>
              </div>
              <div>
                <strong>Pedro Guilherme</strong>
                <span>Técnico de manutenção</span>
              </div>
            </div>
          </article>

          <article className="panel maintenance-checklist">
            <h3>Checklist de manutenção:</h3>
            <h4 className="panel-subtitle">{currentStep.title}</h4>
            <ul className="check-list">
              {currentStep.items.map((item, index) => {
                const key = `${currentStep.id}-${index}`
                return (
                  <li key={key}>
                    <input
                      type="checkbox"
                      checked={Boolean(checkedItems[key])}
                      onChange={() => toggleChecklistItem(index)}
                    />
                    {item}
                  </li>
                )
              })}
            </ul>
            <div className="checklist-nav table-pagination">
              <button
                type="button"
                aria-label="Etapa anterior"
                disabled={isFirstStep}
                onClick={() => setStepIndex((prev) => Math.max(1, prev - 1))}
              >
                &lt;
              </button>
              {checklistSteps.map((step, index) => {
                const pageNum = index + 1
                return (
                  <button
                    key={step.id}
                    type="button"
                    className={stepIndex === pageNum ? 'active' : ''}
                    aria-label={`Etapa ${pageNum}: ${step.title}`}
                    aria-current={stepIndex === pageNum ? 'page' : undefined}
                    onClick={() => setStepIndex(pageNum)}
                  >
                    {pageNum}
                  </button>
                )
              })}
              <button
                type="button"
                aria-label="Próxima etapa"
                disabled={isLastStep}
                onClick={() =>
                  setStepIndex((prev) =>
                    Math.min(checklistSteps.length, prev + 1)
                  )
                }
              >
                &gt;
              </button>
            </div>
          </article>
        </div>

        <article className="panel maintenance-assets">
          <h3>Materiais</h3>
          <ul className="material-list">
            {materialItems.map((item) => (
              <li key={item.label}>
                <label className="asset-marker">
                  <input
                    type="checkbox"
                    checked={Boolean(selectedMaterials[item.label])}
                    onChange={() => toggleMaterial(item.label)}
                  />
                  <span>{item.label}</span>
                </label>
                <strong>{item.price}</strong>
              </li>
            ))}
          </ul>

          <h3>Ferramentas</h3>
          <ul className="check-list">
            {toolItems.map((tool) => (
              <li key={tool}>
                <label className="asset-marker">
                  <input
                    type="checkbox"
                    checked={Boolean(selectedTools[tool])}
                    onChange={() => toggleTool(tool)}
                  />
                  <span>{tool}</span>
                </label>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default MaintenanceDetailPage
