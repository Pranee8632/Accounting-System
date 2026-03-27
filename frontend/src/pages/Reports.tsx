
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, DollarSign, Users } from 'lucide-react';
import { useState,useEffect} from 'react';
import axios from 'axios';

const Reports = () => {
  const [empCount,setEmpCount] = useState(0);
  const [deptCount,setDeptCount] = useState(0);
  const [ monthlyRevenueData,setMonthlyRevenueData] = useState(null);
  const [totalRevenue,setTotalRevenue] = useState(0);
  const [deptSpending,setDeptSpending] = useState(null);
  const fetchEmpCount = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-emp-count`,{
        withCredentials:true,
      }); 
      setEmpCount(res.data.totalEmployees);
    } catch (err) {
      console.error('Failed to fetch employee count:', err);
    }
  };
  const fetchDeptCount = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-dept-count`,{
        withCredentials:true,
      }); 
      setDeptCount(res.data.totalDepartments);
    } catch (err) {
      console.error('Failed to fetch employee count:', err);
    }
  };
  const getTotalRevenue = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-monthly-revenue`,{
        withCredentials:true,
      });
      let total=0; 
      res.data.monthlyRevenueData.map((obj)=>{
          total+=obj.revenue;
      })
      setTotalRevenue(total);
      setMonthlyRevenueData(res.data. monthlyRevenueData);
    } catch (err) {
      console.error('Failed to fetch employee count:', err);
    }
  };
  const getDeptSpending = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/dept-spending`,{
        withCredentials:true,
      });
      console.log(res.data.departmentSpending);
      setDeptSpending(res.data. departmentSpending);
    } catch (err) {
      console.error('Failed to fetch employee count:', err);
    }
  };
  useEffect(()=>{
    fetchEmpCount();
    fetchDeptCount();
    getTotalRevenue();
    getDeptSpending();
  },[])
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Reports Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue}</div>
            {/* <p className="text-xs text-muted-foreground">+20.1% from last month</p> */}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Departments</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{deptCount}</div>
            {/* <p className="text-xs text-muted-foreground">+2 new departments this month</p> */}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{empCount}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Department Spending</CardTitle>
          </CardHeader>
          <CardContent>
          <div className="space-y-4">
          {deptSpending?.map((obj, idx) => (
            <div key={idx} className="flex justify-between">
              <span>{obj.department}</span>
              <span className="font-bold">{obj.totalSpending}</span>
            </div>
          ))}
        </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
