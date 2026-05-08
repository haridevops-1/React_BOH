import { Outlet } from 'react-router-dom';

/**
 * DashboardLayout acts as a wrapper for all dashboard-related pages.
 * It ensures a consistent layout structure for internal app pages.
 */
function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      {/* 
        The <Outlet /> is the most important part here. 
        It tells React Router: "Render the child route's component right here."
      */}
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
