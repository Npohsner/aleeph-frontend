function GapAnalysis({ company }) {
  return (
    <div className="card">
      <h3>Gap Analysis</h3>
      <p>Upside: {company.summary.upside}%</p>
      <p>Target: R$ {company.summary.target_price}</p>
    </div>
  );
}

export default GapAnalysis;