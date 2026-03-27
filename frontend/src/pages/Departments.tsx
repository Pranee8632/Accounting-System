
import { useState,useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Edit, Trash2, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { toast } from 'sonner'; // Add toast for feedback
import { jwtDecode } from 'jwt-decode';
interface DecodedToken {
  role?: string;
  // Add any other properties you expect in the decoded token
}

interface Department {
  id: string;
  name: string;
  head: string;
  budget: number;
  expenditure: number;
  employees: number;
}
const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const fetchDepartments = async () => {
      try {
        // Get the 'jwt' token from cookies
        const token = document.cookie
          .split('; ')
          .find(row => row.startsWith('jwt='))?.split('=')[1];
    
        let role = "admin"; // default
    
        if (token) {
          const decoded = jwtDecode<DecodedToken>(token);
          role = decoded.role || "admin"; // fallback to admin if undefined
        }
        // Determine endpoint based on role
        const endpoint =
          role === "taxAuthority"
            ? "/api/tax-authority/get-all-dept"
            : "/api/admin/get-departments";
    
        const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}${endpoint}`, {
          withCredentials: true,
        });
    
        setDepartments(data);
      } catch (err) {
        console.error('Failed to fetch transactions:', err);
      }
    };
  useEffect(() => {
    // const fetchDepartments = async () => {
    //   try {
    //     const res = await axios.get(
    //       `${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-departments`,
    //       { withCredentials: true } // if using cookies for auth
    //     );
    //     console.log(res.data);
    //     setDepartments(res.data);
    //   } catch (err) {
    //     console.error("Failed to fetch departments", err);
    //   }
    // };

    fetchDepartments();
  }, []);
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this department?")) return;
  
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/delete-dept/${id}`, {
        withCredentials: true,
      });
  
      // Remove from state
      setDepartments(prev => prev.filter(dept => dept.id !== id));
  
      toast.success("Department deleted successfully");
    } catch (error) {
      console.error("Error deleting department:", error);
      toast.error("Failed to delete department");
    }
  };
  const filteredDepartments =departments.filter(
    (dept) => dept.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Departments</h1>
        <Button onClick={() => navigate('/superadmin/create-department')} className="bg-admin-purple hover:bg-admin-light-purple">
          <Plus className="mr-2 h-4 w-4" />
          Add Department
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Department List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center mb-6 relative">
            <Search className="absolute left-3 text-gray-400" size={18} />
            <Input
              placeholder="Search departments..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Department Head</th>
                  <th className="text-left py-3 px-4">Budget</th>
                  <th className="text-left py-3 px-4">Expenditure</th>
                  <th className="text-left py-3 px-4">Employees</th>
                  <th className="text-right py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDepartments.map((dept) => (
                  <tr key={dept.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{dept.name}</td>
                    <td className="py-3 px-4">{dept.head}</td>
                    <td className="py-3 px-4">${dept.budget.toLocaleString()}</td>
                    <td className="py-3 px-4">${dept.expenditure.toLocaleString()}</td>
                    <td className="py-3 px-4">{dept.employees}</td>
                    <td className="py-3 px-4 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit size={16} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-red-500" 
                        onClick={() => handleDelete(dept.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Departments;
