import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import DashboardLayout from "../components/layout/DashboardLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";

// Public Pages
import LandingPage from "../pages/public/LandingPage";
import About from "../pages/public/About";
import NotFound from "../pages/public/NotFound";

// Auth Pages 
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import TrustSignup from "../pages/auth/TrustSignup";

// Donor Pages
import DonorDashboard from "../pages/donor/DonorDashboard";
import CreateDonation from "../pages/donor/CreateDonation";
import MyDonations from "../pages/donor/MyDonations";
import DonorProfile from "../pages/donor/DonorProfile";
import DonationTracking from "../pages/donor/DonationTracking";
import TrustLists from "../pages/donor/TrustLists";

// Trust Pages
import TrustDashboard from "../pages/trust/TrustDashboard";
import TrustProfile from "../pages/trust/TrustProfile";
import TrustDonationDetails from "../pages/trust/TrustDonationDetails";
import TrustDecision from "../pages/trust/TrustDecision";
import TrustUpdate from "../pages/trust/TrustUpdate";
import TrustAcceptedDetails from "../pages/trust/TrustAcceptedDetails";
import TrustRejectedDetails from "../pages/trust/TrustRejectedDetails";
import TrustCompletedDetails from "../pages/trust/TrustCompletedDetails";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";

/**
 * MainRoutes: The "Perfect" Nested Structure
 * We group everything by its logical section (Public, Donor, Trust, Admin).
 */
const routes = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      // 1. Public Routes
      { index: true, element: <LandingPage /> },
      { path: "about", element: <About /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "trust-signup", element: <TrustSignup /> },

      // 2. Donor Protected Section
      {
        path: "donor",
        element: (
          <ProtectedRoute allowedRoles={["donor"]}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: "dashboard", element: <DonorDashboard /> },
          { path: "create", element: <CreateDonation /> },
          { path: "my-donations", element: <MyDonations /> },
          { path: "profile", element: <DonorProfile /> },
          { path: "track/:id", element: <DonationTracking /> },
          { path: "find-trusts", element: <TrustLists /> },
        ],
      },

      // 3. Trust Protected Section
      {
        path: "trust",
        element: (
          <ProtectedRoute allowedRoles={["trust"]}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: "dashboard", element: <TrustDashboard /> },
          { path: "profile", element: <TrustProfile /> },
          { path: "donations", element: <TrustDonationDetails /> },
          { path: "accepted", element: <TrustAcceptedDetails /> },
          { path: "rejected", element: <TrustRejectedDetails /> },
          { path: "completed", element: <TrustCompletedDetails /> },
          { path: "decision/:id", element: <TrustDecision /> },
          { path: "update/:id", element: <TrustUpdate /> },
        ],
      },

      // 4. Admin Protected Section
      {
        path: "admin",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: "dashboard", element: <AdminDashboard /> },
        ],
      },

      // 5. Catch-All 404
      { path: "*", element: <NotFound /> },
    ],
  },
];

const router = createBrowserRouter(routes);

function AppRoutes() {
  return <RouterProvider router={router} />;
}

export default AppRoutes;
