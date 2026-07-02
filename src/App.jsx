import "./App.css";

import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";

import Dashboard from "./pages/Dashboard/Dashboard";

function App() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="content">

        <Header />

        <Dashboard />

      </div>

    </div>
  );
}

export default App;