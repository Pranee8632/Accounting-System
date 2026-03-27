
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { FileText, Download, Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import axios from 'axios';

const TaxSummary = () => {
  const [timeframe, setTimeframe] = useState('year');
  const [TransactionCount,setTransactionCount] = useState(0);
  const [taxPaid,setTaxPaid]=useState(0);
  const [taxPayable,setTaxPayable]=useState(0);
  
  // Sample data for the pie chart
  const taxData = [
    { name: 'Payroll Tax', value: 45000, color: '#8884d8' },
    { name: 'Corporate Tax', value: 32000, color: '#82ca9d' },
    { name: 'Income Tax', value: 25000, color: '#ffc658' },
    { name: 'Sales Tax', value: 18000, color: '#ff8042' },
  ];

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042'];
  const getSummary = async ()=>{
    try{
      const {data} = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/tax-authority/generate-tax-reports`,{
        withCredentials:true,
      })
      console.log(data);
      setTransactionCount(data.totalTransactions);
      setTaxPaid(data.totalTaxPaid);
      setTaxPayable(data.totalTaxableAmount);
    }catch(err){
      console.log(err);
      console.error(err);
    }
  }
  useEffect(()=>{
    getSummary();
  },[])
  return (
    <div className="space-y-6">
      {/* <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Tax Summary Report</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Download size={16} />
            Export Report
          </Button>
          <Button className="bg-admin-purple hover:bg-admin-light-purple flex items-center gap-2">
            <FileText size={16} />
            Generate New Report
          </Button>
        </div>
      </div> */}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Tax Summary Overview</CardTitle>
          <div className="flex items-center gap-2">
            <Filter size={16} />
            <Select value={timeframe} onValueChange={setTimeframe}>
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Select Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-sm font-medium text-gray-500">Total Transactions</h3>
                  <p className="text-3xl font-bold mt-2">{TransactionCount}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-sm font-medium text-gray-500">Total tax paid</h3>
                  <p className="text-3xl font-bold mt-2">${taxPaid}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-sm font-medium text-gray-500">Total tax payable</h3>
                  <p className="text-3xl font-bold mt-2">${taxPayable}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taxData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {taxData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tax Breakdown by Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Type</th>
                  <th className="text-left py-3 px-4">Count</th>
                  <th className="text-left py-3 px-4">Total Amount</th>
                  <th className="text-left py-3 px-4">Average Amount</th>
                  <th className="text-left py-3 px-4">Percentage</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      Payroll Tax
                    </span>
                  </td>
                  <td className="py-3 px-4">156</td>
                  <td className="py-3 px-4 font-medium">$45,000</td>
                  <td className="py-3 px-4">$288.46</td>
                  <td className="py-3 px-4">37.5%</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Corporate Tax
                    </span>
                  </td>
                  <td className="py-3 px-4">45</td>
                  <td className="py-3 px-4 font-medium">$32,000</td>
                  <td className="py-3 px-4">$711.11</td>
                  <td className="py-3 px-4">26.7%</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      Income Tax
                    </span>
                  </td>
                  <td className="py-3 px-4">189</td>
                  <td className="py-3 px-4 font-medium">$25,000</td>
                  <td className="py-3 px-4">$132.28</td>
                  <td className="py-3 px-4">20.8%</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      Sales Tax
                    </span>
                  </td>
                  <td className="py-3 px-4">42</td>
                  <td className="py-3 px-4 font-medium">$18,000</td>
                  <td className="py-3 px-4">$428.57</td>
                  <td className="py-3 px-4">15.0%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TaxSummary;
