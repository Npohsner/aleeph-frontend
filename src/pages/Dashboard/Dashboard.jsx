import { useEffect, useState } from "react";
import { api } from "../../services/api";

import MetricCard from "../../components/MetricCard/MetricCard";
import CompanyOverview from "../../components/CompanyOverview/CompanyOverview";
import ConvictionOverview from "../../components/ConvictionOverview/ConvictionOverview";
import GapAnalysis from "../../components/GapAnalysis/GapAnalysis";
import ValueMap from "../../components/ValueMap/ValueMap";
import TrendMap from "../../components/TrendMap/TrendMap";
import FactorExplorer from "../../components/FactorExplorer/FactorExplorer";

function Dashboard() {
  const [company, setCompany] = useState(null);

  useEffect(() => {
    carregarEmpresa();
  }, []);

  async function carregarEmpresa() {
    try {
      const response = await api.get("/dashboard/company/PETR4");
      setCompany(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  if (!company) {
    return <p>Carregando...</p>;
  }

  return (
    <div className="dashboard">

      <CompanyOverview company={company} />

      <div className="metrics">
        <MetricCard label="Preço Atual" value={`R$ ${company.summary.preco}`} />
        <MetricCard label="Preço Alvo" value={`R$ ${company.summary.target_price}`} />
        <MetricCard label="Upside" value={`${company.summary.upside}%`} />
        <MetricCard label="Conviction" value={company.summary.conviction_score} />
      </div>

      <div className="dashboard-grid">
        <ConvictionOverview company={company} />
        <GapAnalysis company={company} />
      </div>

      <div className="dashboard-grid">
        <ValueMap />
        <TrendMap />
      </div>

      <FactorExplorer />

    </div>
  );
}

export default Dashboard;