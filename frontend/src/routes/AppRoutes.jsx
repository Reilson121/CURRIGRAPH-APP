import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "../layouts/AppLayout";

import LoginPage      from "../pages/LoginPage";
import DashboardPage  from "../pages/DashboardPage";
import GrafoPage      from "../pages/GrafoPage";
import DisciplinasPage from "../pages/DisciplinasPage";
import ExecucaoPage   from "../pages/ExecucaoPage";
import OrdenacaoPage  from "../pages/OrdenacaoPage";
import HierarquiaPage from "../pages/HierarquiaPage";
import GargalosPage   from "../pages/GargalosPage";
import SimulacaoPage  from "../pages/SimulacaoPage";
import CiclosPage     from "../pages/CiclosPage";
import SobrePage      from "../pages/SobrePage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route element={<AppLayout />}>
          <Route path="/dashboard"  element={<DashboardPage />} />
          <Route path="/grafo"      element={<GrafoPage />} />
          <Route path="/disciplinas" element={<DisciplinasPage />} />
          <Route path="/execucao"   element={<ExecucaoPage />} />
          <Route path="/ordenacao"  element={<OrdenacaoPage />} />
          <Route path="/hierarquia" element={<HierarquiaPage />} />
          <Route path="/gargalos"   element={<GargalosPage />} />
          <Route path="/simulacao"  element={<SimulacaoPage />} />
          <Route path="/ciclos"     element={<CiclosPage />} />
          <Route path="/sobre"      element={<SobrePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
