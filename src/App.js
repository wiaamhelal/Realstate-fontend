import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Login from "./pages/Login";
import AddProperty from "./pages/AddProperty";
import ProtectedRoute from "./componets/auth/ProtectedRoute";
import Register from "./pages/Register";
import Favorites from "./pages/Favorites";
import AdminLayout from "./componets/admin/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
// import AdminSectionPlaceholder from "./pages/AdminSectionPlaceholder";
import PendingApprovals from "./pages/PendingApprovals";
import PropertiesManagement from "./pages/PropertiesManagement";
import AdminPropertyDetails from "./componets/admin/AdminPropertyDetails";
import EditProperty from "./componets/admin/EditProperty";
import AdminUsers from "./pages/AdminUsers";
import AdminAgents from "./componets/admin/AdminAgents";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/properties" element={<Properties />} />

      <Route path="/properties/:id" element={<PropertyDetails />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/add-property"
        element={
          <ProtectedRoute>
            <AddProperty />
          </ProtectedRoute>
        }
      />
      <Route
        path="/favorites"
        element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        }
      />
      {/* <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="properties/:id" element={<AdminPropertyDetails />} />
        <Route path="properties" element={<PropertiesManagement />} />
        <Route path="pending-approvals" element={<PendingApprovals />} />
        <Route path="properties/:id/edit" element={<EditProperty />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="agents" element={<AdminAgents />} />
      </Route> */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />

        <Route path="properties" element={<PropertiesManagement />} />
        <Route path="properties/:id/edit" element={<EditProperty />} />
        <Route path="properties/:id" element={<AdminPropertyDetails />} />

        <Route path="pending-approvals" element={<PendingApprovals />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="agents" element={<AdminAgents />} />
      </Route>
    </Routes>
  );
}

export default App;
