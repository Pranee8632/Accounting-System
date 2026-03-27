
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, Users, Calendar, ShoppingBag } from 'lucide-react';
import StatCard from '@/components/StatCard';
import { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [monthlyData,setMonthlyData] = useState(null);
  const [weeklyData,setWeeklyData] = useState(null);
  const [spend,setSpend] =useState(0);
  const [sales,setSales] =useState(0);
  const [earnings,setEarnings]=useState(0);
   const getMonthlyData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-monthly-revenue-and-expenses`,{
          withCredentials:true,
        });
        console.log(res.data.monthlyData)
        setMonthlyData(res.data.  monthlyData);
      } catch (err) {
        console.error('Failed to fetch employee count:', err);
      }
    };
   const getWeeklyData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-weekly-revenue`,{
          withCredentials:true,
        });
        console.log(res.data.weeklyData)
        setWeeklyData(res.data.weeklyData);
      } catch (err) {
        console.error('Failed to fetch employee count:', err);
      }
    };
   const getSpendAndSalesData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-monthly-spend-and-sales`,{
          withCredentials:true,
        });
        let total=0;
        res.data.monthlyEarnings?.map((obj)=>{
          total+=obj.earnings;
        })
        setEarnings(total);
      } catch (err) {
        console.error('Failed to fetch employee count:', err);
      }
    };
   const getmonthlyEarnings = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-monthly-earnings'`,{
          withCredentials:true,
        });
        setSpend(res.data.spendingThisMonth);
        setSales(res.data.salesThisMonth)
      } catch (err) {
        console.error('Failed to fetch employee count:', err);
      }
    };
  useEffect(()=>{
    getMonthlyData();
    getWeeklyData ();
    getSpendAndSalesData();
  },[])
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          label="Earnings" 
          value={`$${earnings}`}
          icon={<DollarSign size={24} />}
        />
       <StatCard 
        label="Spend this month" 
        value={`$${spend}`} 
        icon={<ShoppingBag size={24} />}
        colorClass="text-pink-500"
      />
      <StatCard 
        label="Sales" 
        value={`$${sales}`} 
        trend={{ value: "23%", positive: true }}
        icon={<DollarSign size={24} />}
        colorClass="text-green-600"
      />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="stat-card h-80">
          <h3 className="text-lg font-medium text-gray-500 mb-4">Monthly Overview</h3>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#8B5CF6" 
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                name="Revenue"
              />
              <Area 
                type="monotone" 
                dataKey="expenses" 
                stroke="#0EA5E9" 
                fillOpacity={1} 
                fill="url(#colorExpenses)" 
                name="Expenses"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="stat-card h-80">
          <h3 className="text-lg font-medium text-gray-500 mb-4">Weekly Revenue</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={weeklyData}>
              <XAxis dataKey="name" />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip />
              <Bar 
                dataKey="revenue" 
                fill="#8B5CF6" 
                radius={[4, 4, 0, 0]} 
                name="Revenue"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
