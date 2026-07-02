function CompanyOverview({ company }) {
  return (
    <div className="card">
      <h2>{company.company.nome}</h2>
      <p>
        <strong>{company.company.ticker}</strong> • {company.company.setor} • {company.company.pais}
      </p>
    </div>
  );
}

export default CompanyOverview;