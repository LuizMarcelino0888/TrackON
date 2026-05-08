function SimpleListPage({ title }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      <div className="panel">
        <p>Pagina de {title.toLowerCase()} pronta para receber os dados reais.</p>
      </div>
    </section>
  )
}

export default SimpleListPage
