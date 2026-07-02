function ConvictionOverview({ company }) {
  return (
    <div className="card">
      <h3>Conviction Overview</h3>
      <p>Score: {company.summary.conviction_score}</p>
      <p>Classificação: High Conviction</p>
    </div>
  );
}

export default ConvictionOverview;