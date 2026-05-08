import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './styles/geral.css'
import './styles/home.css'
import './styles/dashboard.css'
import './styles/overview.css'
import './styles/machine-detail.css'
import './styles/maintenance-list.css'
import './styles/maintenance-detail.css'
import './styles/costs.css'
import './styles/login.css'
import './styles/profile.css'
import './styles/employees.css'
import './styles/notifications.css'
import './styles/responsive.css'
import DashboardLayout from './pages/DashboardLayout'
import CostsPage from './pages/CostsPage'
import EmployeesPage from './pages/EmployeesPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import MaintenanceDetailPage from './pages/MaintenanceDetailPage'
import MaintenanceListPage from './pages/MaintenanceListPage'
import MachineDetailPage from './pages/MachineDetailPage'
import MachinesPage from './pages/MachinesPage'
import OverviewPage from './pages/OverviewPage'
import NotificationsPage from './pages/NotificationsPage'
import ProfilePage from './pages/ProfilePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="maquinas" element={<MachinesPage />} />
          <Route path="maquinas/detalhe" element={<MachineDetailPage />} />
          <Route path="manutencoes/detalhe" element={<MaintenanceDetailPage />} />
          <Route
            path="manutencoes"
            element={<MaintenanceListPage type="todas" title="Manutenções" />}
          />
          <Route
            path="historico"
            element={<MaintenanceListPage type="historico" title="Histórico" />}
          />
          <Route
            path="agendamentos"
            element={
              <MaintenanceListPage type="agendamentos" title="Agendamentos" />
            }
          />
          <Route path="funcionarios" element={<EmployeesPage />} />
          <Route path="custos" element={<CostsPage />} />
          <Route path="notificacoes" element={<NotificationsPage />} />
          <Route path="perfil" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
