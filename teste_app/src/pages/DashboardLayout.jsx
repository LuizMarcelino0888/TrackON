import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'
import TopNavbar from '../components/TopNavbar'

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-content">
        <TopNavbar />
        <div className="dashboard-main">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default DashboardLayout
