
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import AdminLayout from "./components/AdminLayout";
import TaxAuthorityLayout from "./components/TaxAuthorityLayout";
import Dashboard from "./pages/Dashboard";
import EmployeeManagement from "./pages/EmployeeManagement";
import RegisterEmployee from "./pages/RegisterEmployee";
import Departments from "./pages/Departments";
import CreateDepartment from "./pages/CreateDepartment";
import Transactions from "./pages/Transactions";
import NotFound from "./pages/NotFound";
import TaxDashboard from "./pages/TaxDashboard";
import TaxSummary from "./pages/TaxSummary";
import AddTaxTransaction from "./pages/AddTaxTransaction";
import TransactionFilter from "./pages/TransactionFilter";
import Profile from "./pages/Profile";
import SuperAdminLayout from "./components/SuperAdminLayout";
import AddAdmin from "./pages/AddAdmin";
import AddTaxAuthority from "./pages/AddTaxAuthority";
import Reports from "./pages/Reports";
import UserManagement from "./pages/UserManagement";
import Index from "./pages/Index";
// import IndividualDashboard from "./pages/IndividualDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Routes>
              {/* Authentication Routes */}
              <Route path="/" element={<Index />} />
              
              {/* SuperAdmin Routes */}
              <Route path="/superadmin" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><Dashboard /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/users" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><UserManagement /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/add-admin" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><AddAdmin /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/add-tax-authority" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><AddTaxAuthority /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/departments" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><Departments /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/employees" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><EmployeeManagement /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/create-department" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><CreateDepartment /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/register-employee" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><RegisterEmployee /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/transactions" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><Transactions /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/reports" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><Reports /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/superadmin/profile" element={
                <ProtectedRoute requiredRole="superadmin">
                  <SuperAdminLayout><Profile /></SuperAdminLayout>
                </ProtectedRoute>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout><Dashboard /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/employees" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout><EmployeeManagement /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/register-employee" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout><RegisterEmployee /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/departments" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout><Departments /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/create-department" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout><CreateDepartment /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/transactions" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout><Transactions /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/profile" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout><Profile /></AdminLayout>
                </ProtectedRoute>
              } />
              
              {/* Tax Authority Routes */}
              <Route path="/tax" element={
                <ProtectedRoute requiredRole="taxauthority">
                  <TaxAuthorityLayout><TaxDashboard /></TaxAuthorityLayout>
                </ProtectedRoute>
              } />
              <Route path="/tax/transactions" element={
                <ProtectedRoute requiredRole="taxauthority">
                  <TaxAuthorityLayout><Transactions /></TaxAuthorityLayout>
                </ProtectedRoute>
              } />
              <Route path="/tax/transactions/filter" element={
                <ProtectedRoute requiredRole="taxauthority">
                  <TaxAuthorityLayout><TransactionFilter /></TaxAuthorityLayout>
                </ProtectedRoute>
              } />
              <Route path="/tax/transactions/search" element={
                <ProtectedRoute requiredRole="taxauthority">
                  <TaxAuthorityLayout><TransactionFilter /></TaxAuthorityLayout>
                </ProtectedRoute>
              } />
              <Route path="/tax/tax-summary" element={
                <ProtectedRoute requiredRole="taxauthority">
                  <TaxAuthorityLayout><TaxSummary /></TaxAuthorityLayout>
                </ProtectedRoute>
              } />
              <Route path="/tax/add-tax" element={
                <ProtectedRoute requiredRole="taxauthority">
                  <TaxAuthorityLayout><AddTaxTransaction /></TaxAuthorityLayout>
                </ProtectedRoute>
              } />
              <Route path="/tax/departments" element={
                <ProtectedRoute requiredRole="taxauthority">
                  <TaxAuthorityLayout><Departments /></TaxAuthorityLayout>
                </ProtectedRoute>
              } />
              <Route path="/tax/profile" element={
                <ProtectedRoute requiredRole="taxauthority">
                  <TaxAuthorityLayout><Profile /></TaxAuthorityLayout>
                </ProtectedRoute>
              } />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
