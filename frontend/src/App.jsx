
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import EmployeeDashboard from "./pages/EmployeeDashboard";

// Admin कडून Employee account तयार करण्यासाठी
import CreateEmployeeAccount from "./pages/CreateEmployeeAccount";

// Route protection
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Login Page */}
      <Route
        path="/"
        element={<Login />}
      />

      {/* Admin Routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["admin"]} />
        }
      >
        {/* Admin Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Employee Management */}
        <Route
          path="/employees"
          element={<Employees />}
        />

        <Route
          path="/employees/add"
          element={<AddEmployee />}
        />

        <Route
          path="/employees/edit/:id"
          element={<EditEmployee />}
        />

        {/* Admin creates Employee login account */}
        <Route
          path="/admin/create-employee"
          element={<CreateEmployeeAccount />}
        />
      </Route>

      {/* Employee Routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["employee"]} />
        }
      >
        <Route
          path="/employee/dashboard"
          element={<EmployeeDashboard />}
        />
      </Route>

      {/* Unknown Routes */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
