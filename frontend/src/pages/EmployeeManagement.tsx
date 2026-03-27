
import { useState,useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Edit, Trash2, UserPlus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';

interface Employee {
  _id: string;
  empname: string;  // Name of the employee
  salary: number;   // Employee's salary
  phoneNumber: string;  // Employee's phone number
  hireDate: string;  // Hire date of the employee
  department: {
    deptname:String,
  };  // Employee's department (referenced as ObjectId)
  addEmpBy: string; 
  position:String; // Admin who added the employee (referenced as ObjectId)
}

const EmployeeManagement = () => {
  const [loading, setLoading] = useState<boolean>(true);
   const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const handleDelete = async (empId: string) => {
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/delete-emp/${empId}`, {
        withCredentials: true,
      });
  
      toast.success("Employee deleted successfully");
  
      // Refresh the list locally
      setEmployees((prev) => prev.filter((emp) => emp._id !== empId));
    } catch (error) {
      console.error("Failed to delete employee:", error);
      toast.error("Failed to delete employee");
    }
  };
  const fetchEmployees = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/search-employees`,{
          withCredentials:true,
        });  
        console.log(res.data);
        setEmployees(res.data);  
      } catch (err) {
        console.error('Error fetching employees:', err);
        toast.error('Failed to load employees');
      } finally {
        setLoading(false);
      }
    };
  
    // Use effect hook to fetch data on component mount
    useEffect(() => {
      fetchEmployees();
    }, []);

  const filteredEmployees = employees.filter(
    (employee) =>
      employee.empname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.deptname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Employee Management</h1>
        <Button onClick={() => navigate('/superadmin/register-employee')} className="bg-admin-purple hover:bg-admin-light-purple">
          <UserPlus className="mr-2 h-4 w-4" />
          Add Employee
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employee Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center mb-6 relative">
            <Search className="absolute left-3 text-gray-400" size={18} />
            <Input
              placeholder="Search employees by name or department..."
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
                  <th className="text-left py-3 px-4">Department</th>
                  <th className="text-left py-3 px-4">Position</th>
                  <th className="text-left py-3 px-4">Salary</th>
                  <th className="text-left py-3 px-4">Hire Date</th>
                  <th className="text-left py-3 px-4">Phone</th>
                  <th className="text-right py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{employee.empname}</td>
                    <td className="py-3 px-4">{employee.department.deptname}</td>
                    <td className="py-3 px-4">{employee.position}</td>
                    <td className="py-3 px-4">${employee.salary.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      {new Date(employee.hireDate).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                  </td>
                    <td className="py-3 px-4">{employee.phoneNumber}</td>
                    <td className="py-3 px-4 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit size={16} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-red-500" 
                        onClick={() => handleDelete(employee._id)}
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

export default EmployeeManagement;
