
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Filter, Search, Calendar, DollarSign } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import axios from 'axios';
import {jwtDecode} from "jwt-decode";
interface DecodedToken {
  role?: string;
  // Add any other properties you expect in the decoded token
}
interface Transaction {
  id: string;
  type: string;
  description: string;
  amount: number;
  date: string;
  department: string;
  employee?: string;
}

const TransactionFilter = () => {
  const [searchType, setSearchType] = useState('date');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [transactionType, setTransactionType] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [department, setDepartment] = useState("");
  const [transactions, setTransactions] = useState([]);
  const fetchTransactions = async () => {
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
            ? "/api/tax-authority/view-transactions"
            : "/api/admin/get-transactions";
    
        const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}${endpoint}`, {
          withCredentials: true,
        });
    
        console.log(data);
        const transformed = data.map((tx, index) => ({
          id: (index + 1).toString(),
          type: tx.type,
          transactionType:
            tx.type === 'payroll'
              ? 'Salary'
              : tx.transactionType === 'credit'
              ? 'Income'
              : 'Expense',
          description: tx.description,
          amount: tx.amount,
          employeeId: tx.type === 'payroll' ? tx.employeeId : undefined,
          from: tx.from,
          to: tx.to,
          employee: tx.from,
          departmentId: tx.type === 'payroll' ? tx.departmentId : undefined,
          department: tx.to,
          date: tx.date,
        }));
    
        setTransactions(transformed);
      } catch (err) {
        console.error('Failed to fetch transactions:', err);
    };
  }
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_SERVER}/api/tax-authority/get-all-dept`,
          { withCredentials: true }
        );
        setDepartments(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDepartments();
    fetchTransactions();
  }, []);

  useEffect(() => {
    if (departments.length > 0 && !department) {
      setDepartment(departments[0].id);
    }
  }, [departments]);



  // Sample transactions for the dem

  const handleSearch = () => {
    // Simulate API call
    setTimeout(() => {
      let results = [...transactions];
      
      // Filter by transaction type if selected
      if (transactionType && searchType === 'type') {
        results = results.filter(txn => txn.type === transactionType);
      }
      
      // Filter by date range if search type is date
      if (searchType === 'date' && (startDate || endDate)) {
        if (startDate) {
          results = results.filter(txn => new Date(txn.date) >= new Date(startDate));
        }
        if (endDate) {
          results = results.filter(txn => new Date(txn.date) <= new Date(endDate));
        }
      }
      
      // Filter by amount range if search type is amount
      if (searchType === 'amount' && (minAmount || maxAmount)) {
        if (minAmount) {
          results = results.filter(txn => txn.amount >= parseFloat(minAmount));
        }
        if (maxAmount) {
          results = results.filter(txn => txn.amount <= parseFloat(maxAmount));
        }
      }
      
      // Filter by department if search type is department
      if (searchType === 'department' && department && department !== 'all') {
        results = results.filter(txn => txn.department === department);
      }
      
      setFilteredTransactions(results);
      setIsSearching(false);
    }, 800);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'tax':
        return 'bg-purple-100 text-purple-800';
      case 'payroll':
        return 'bg-blue-100 text-blue-800';
      case 'income':
        return 'bg-green-100 text-green-800';
      case 'expense':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const resetFilters = () => {
    setSearchType('date');
    setStartDate('');
    setEndDate('');
    setTransactionType('');
    setMinAmount('');
    setMaxAmount('');
    setDepartment('');
    setFilteredTransactions([]);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Filter Transactions</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter Criteria</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={searchType} onValueChange={setSearchType} className="w-full">
            <TabsList className="w-full justify-start mb-6">
              <TabsTrigger value="date" className="flex items-center gap-2">
                <Calendar size={16} />
                By Date Range
              </TabsTrigger>
              <TabsTrigger value="type" className="flex items-center gap-2">
                <Filter size={16} />
                By Type
              </TabsTrigger>
              <TabsTrigger value="amount" className="flex items-center gap-2">
                <DollarSign size={16} />
                By Amount
              </TabsTrigger>
              <TabsTrigger value="department" className="flex items-center gap-2">
                <Search size={16} />
                By Department
              </TabsTrigger>
            </TabsList>

            <TabsContent value="date" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input 
                    id="startDate" 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input 
                    id="endDate" 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="type" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="transactionType">Transaction Type</Label>
                <Select value={transactionType} onValueChange={setTransactionType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a transaction type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tax">Tax</SelectItem>
                    <SelectItem value="payroll">Payroll</SelectItem>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expense">Expense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="amount" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minAmount">Minimum Amount ($)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                    <Input 
                      id="minAmount" 
                      type="number" 
                      placeholder="0.00"
                      className="pl-9"
                      value={minAmount}
                      onChange={(e) => setMinAmount(e.target.value)}
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxAmount">Maximum Amount ($)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                    <Input 
                      id="maxAmount" 
                      type="number" 
                      placeholder="0.00"
                      className="pl-9"
                      value={maxAmount}
                      onChange={(e) => setMaxAmount(e.target.value)}
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="department" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select value={department} onValueChange={setDepartment}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.id}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex flex-col md:flex-row gap-3 mt-6 justify-end">
            <Button 
              variant="outline" 
              onClick={resetFilters}
            >
              Reset Filters
            </Button>
            <Button 
              className="bg-admin-purple hover:bg-admin-light-purple"
              onClick={handleSearch}
              disabled={isSearching}
            >
              {isSearching ? 'Searching...' : 'Search Transactions'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {filteredTransactions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Search Results</CardTitle>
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
                  {filteredTransactions.map((txn) => (
                    <tr key={txn.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-mono text-sm">{txn.id}</td>
                      <td className="py-3 px-4">{txn.date}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(txn.type)}`}>
                          {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">{txn.description}</td>
                      <td className="py-3 px-4">{txn.department}</td>
                      <td className="py-3 px-4 text-right font-medium">${txn.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TransactionFilter;
