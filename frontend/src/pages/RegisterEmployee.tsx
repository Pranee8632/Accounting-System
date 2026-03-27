
import { useState,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import axios from 'axios';

import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

const RegisterEmployee = () => {
  const [departments, setDepartments] = useState([]);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    empname: '',
    department: '',
    position: '',
    salary: '',
    hireDate: '',
    phoneNumber: '',
    email: '',
  });
    const fetchDepartments = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-departments`,
          { withCredentials: true } // if using cookies for auth
        );
        console.log(res.data);
        setDepartments(res.data);
      } catch (err) {
        console.error("Failed to fetch departments", err);
      }
    };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    const { empname, department, salary, phoneNumber, hireDate,position } = formData;
  
    // Validation
    if (!empname || !department || !salary) {
      toast.error('Please fill in all required fields');
      return;
    }
  
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_SERVER}/api/admin/add-employee/${department}`,
        {
          empname,
          salary,
          phoneNumber,
          hireDate,
          position,
        },
        { withCredentials: true }
      );
  
      toast.success(res.data.message || 'Employee registered successfully!');
  
      setTimeout(() => {
        navigate('/superadmin/employees');
      }, 1500);
    } catch (error: any) {
      console.error('Error registering employee:', error);
      toast.error(
        error?.response?.data?.message || 'Failed to register employee'
      );
    }
  };
  
  useEffect(()=>{
    fetchDepartments();
  },[])
  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Register New Employee</CardTitle>
          <CardDescription>Add a new employee to your organization</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input 
                  id="empname" 
                  name="empname" 
                  value={formData.empname} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="department">Department *</Label>
              <Select 
                onValueChange={(value) => handleSelectChange('department', value)}
                value={formData.department}
              >
                <SelectTrigger id="department">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    dept.id && (
                      <SelectItem key={dept.id} value={dept.name}>
                        {dept.name}
                      </SelectItem>
                    )
                  ))}
                </SelectContent>
              </Select>
          </div>



              <div className="space-y-2">
                <Label htmlFor="position">Position *</Label>
                <Input 
                  id="position" 
                  name="position" 
                  value={formData.position} 
                  onChange={handleChange} 
                  required 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="salary">Salary (USD) *</Label>
                <Input 
                  id="salary" 
                  name="salary" 
                  type="number" 
                  value={formData.salary} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hireDate">Hire Date</Label>
                <Input 
                  id="hireDate" 
                  name="hireDate" 
                  type="date" 
                  value={formData.hireDate} 
                  onChange={handleChange} 
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input 
                id="phoneNumber" 
                name="phoneNumber" 
                value={formData.phoneNumber} 
                onChange={handleChange} 
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end space-x-2">
            <Button variant="outline" type="button" onClick={() => navigate('/employees')}>
              Cancel
            </Button>
            <Button type="submit" className="bg-admin-purple hover:bg-admin-light-purple">
              Register Employee
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default RegisterEmployee;
