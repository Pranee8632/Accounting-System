
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart2, Banknote, Users, Info, ArrowUp, ArrowDown } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { useEffect, useState } from 'react';
import axios from 'axios';

const TaxDashboard = () => {
  const [taxSummaryData,setTaxSummaryData]= useState([]);
  const [recentTransactions,setRecentTransactions] = useState([]);
  const[dashboardSummary,setDashboardSummary]=useState(null);
  const [loading,setLoading]=useState(true);
  const fetchTaxSummaryData = async()=>{
    try{
      const {data} = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/tax-authority/monthly-tax-summary`,{
        withCredentials:true,
      })
      console.log(data);
      setTaxSummaryData(data);
    }catch(err){
      console.log(err);
      console.error(err);
    }
  }
  const fetchRecentTransactions = async()=>{
    try{
      const {data} = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/tax-authority/get-recent-transactions`,{
        withCredentials:true,
      })
      console.log(data);
      setRecentTransactions(data);
    }catch(err){
      console.log(err);
      console.error(err);
    }
  }
  const fetchDashBoardSummary = async()=>{
    try{
      const {data} = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/tax-authority/get-dash-board-summary`,{
        withCredentials:true,
      })
      console.log(data);
      setDashboardSummary(data);
    }catch(err){
      console.log(err);
      console.error(err);
    }
  }
  useEffect(()=>{
    fetchTaxSummaryData();
    fetchRecentTransactions();
    fetchDashBoardSummary();
    setLoading(false);
  },[])
  if(loading){
    return (<div>Loading ....</div>)
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tax Authority Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Tax Collected</p>
                <h3 className="text-2xl font-bold mt-1">${dashboardSummary?.totalTaxCollected}</h3>
                <div className="flex items-center mt-1 text-green-600 text-sm">
                  <ArrowUp size={16} className="mr-1" />
                  <span>{dashboardSummary?.comparison?.taxCollectedChang}% from last month</span>
                </div>
              </div>
              <div className="bg-admin-purple/10 p-3 rounded-full">
                <Banknote size={24} className="text-admin-purple" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Taxable Transactions</p>
                <h3 className="text-2xl font-bold mt-1">{dashboardSummary?.taxableTransactionCount}</h3>
                <div className="flex items-center mt-1 text-green-600 text-sm">
                  <ArrowUp size={16} className="mr-1" />
                  <span>{dashboardSummary?.comparison?.transactionChange}% from last month</span>
                </div>
              </div>
              <div className="bg-blue-500/10 p-3 rounded-full">
                <BarChart2 size={24} className="text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Departments</p>
                <h3 className="text-2xl font-bold mt-1">{dashboardSummary?.totalDepartments}</h3>
                <div className="flex items-center mt-1 text-blue-600 text-sm">
                  <Info size={16} className="mr-1" />
                  <span>{dashboardSummary?.comparison?.newDepartments} added this month</span>
                </div>
              </div>
              <div className="bg-purple-500/10 p-3 rounded-full">
                <Users size={24} className="text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Avg Tax Rate</p>
                <h3 className="text-2xl font-bold mt-1">{dashboardSummary?.avgTaxRate}%</h3>
                <div className="flex items-center mt-1 text-red-600 text-sm">
                  <ArrowDown size={16} className="mr-1" />
                  <span>{dashboardSummary?.comparison?. avgTaxRateChange}% from last month</span>
                </div>
              </div>
              <div className="bg-orange-500/10 p-3 rounded-full">
                <Banknote size={24} className="text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Tax Collection Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  width={500}
                  height={300}
                  data={taxSummaryData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="tax" fill="#8884d8" />
                  <Bar dataKey="payroll" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Transaction Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  width={500}
                  height={300}
                  data={taxSummaryData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="payroll" fill="#82ca9d" />
                  <Bar dataKey="expense" fill="#ffc658" />
                  <Bar dataKey="income" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Tax Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">ID</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Type</th>
                  <th className="text-left py-3 px-4">Description</th>
                  <th className="text-left py-3 px-4">Department</th>
                  <th className="text-right py-3 px-4">Amount</th>
                </tr>
              </thead>
              <tbody>
  {recentTransactions.map((tx) => (
    <tr key={tx.id} className="border-b hover:bg-gray-50">
      <td className="py-3 px-4 font-mono text-sm">{tx.id}</td>
      <td className="py-3 px-4">{tx.date}</td>
      <td className="py-3 px-4">
        <span
          className={`
            px-2 py-1 rounded-full text-xs font-medium
            ${
              tx.type === 'Tax'
                ? 'bg-green-100 text-green-800'
                : tx.type === 'Payroll'
                ? 'bg-blue-100 text-blue-800'
                : tx.type === 'Income'
                ? 'bg-orange-100 text-orange-800'
                : 'bg-gray-100 text-gray-800'
            }
          `}
        >
          {tx.type}
        </span>
      </td>
      <td className="py-3 px-4">{tx.description}</td>
      <td className="py-3 px-4">{tx.department}</td>
      <td className="py-3 px-4 text-right font-medium">
        ${tx.amount.toLocaleString()}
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

export default TaxDashboard;
