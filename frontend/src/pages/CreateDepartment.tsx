
import { useState,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import axios from 'axios';
interface Employee {
  _id: string;
  empname: string;  // Name of the employee
  salary: number;   // Employee's salary
  phoneNumber: string;  // Employee's phone number
  hireDate: string;  // Hire date of the employee
  department: string;  // Employee's department (referenced as ObjectId)
  addEmpBy: string;  // Admin who added the employee (referenced as ObjectId)
}


import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

interface Employee {
  id: string;
  name: string;
}


const CreateDepartment = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch employees from the backend API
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

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    budget: '',
    deptHead: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    // Add validation
    if (!formData.name || !formData.budget || !formData.deptHead) {
      toast.error('Please fill in all required fields');
      return;
    }
  
    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_SERVER}/api/superAdmin/create-dept`, {
        deptname: formData.name,
        budget: Number(formData.budget),
        deptHead: formData.deptHead
      }, {
        withCredentials: true // if you're using cookies for auth
      });
  
      toast.success('Department created successfully!');
      console.log('Created Department:', response.data);
  
      // Redirect to departments list
      setTimeout(() => {
        navigate('/superadmin/departments');
      }, 1500);
  
    } catch (error: any) {
      console.error('Error creating department:', error);
      toast.error(error?.response?.data?.message || 'Failed to create department');
    }
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Create New Department</CardTitle>
          <CardDescription>Add a new department to your organization</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Department Name *</Label>
              <Input 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="budget">Budget (USD) *</Label>
              <Input 
                id="budget" 
                name="budget" 
                type="number" 
                value={formData.budget} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deptHead">Department Head *</Label>
              <Select 
                onValueChange={(value) => handleSelectChange('deptHead', value)}
                value={formData.deptHead}
              >
                <SelectTrigger id="deptHead">
                  <SelectValue placeholder="Select department head" />
                </SelectTrigger>
                <SelectContent>
                  {employees.map(employee => (
                    <SelectItem key={employee._id} value={employee._id}>
                      {employee.empname}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end space-x-2">
            <Button variant="outline" type="button" onClick={() => navigate('/departments')}>
              Cancel
            </Button>
            <Button type="submit" className="bg-admin-purple hover:bg-admin-light-purple">
              Create Department
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default CreateDepartment;
