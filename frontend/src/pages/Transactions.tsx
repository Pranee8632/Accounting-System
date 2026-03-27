import { useState,useEffect} from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, FileText, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import axios from 'axios';
import {jwtDecode} from "jwt-decode";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import AddTransactionDialog from '@/components/AddTransactionDialog';

interface DecodedToken {
  role?: string;
  // Add any other properties you expect in the decoded token
}
interface Transaction {
  id: string;
  type: 'payroll' | 'expense' | 'income';
  transactionType: string;
  description: string;
  amount: number;
  from?: string;
  to?: string;
  employeeId?: string;
  employeeName?: string;
  departmentId?: string;
  departmentName?: string;
  date: string;
}

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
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
        employeeName: tx.from,
        departmentId: tx.type === 'payroll' ? tx.departmentId : undefined,
        departmentName: tx.to,
        date: tx.date,
      }));
  
      setTransactions(transformed);
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const filteredTransactions = transactions.filter(
    (transaction) => {
      const matchesSearch = 
        transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (transaction.employeeName && transaction.employeeName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (transaction.departmentName && transaction.departmentName.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesType = activeTab === 'all' || transaction.type === activeTab;
      const matchesDate = dateFilter === '' || transaction.date === dateFilter;
      
      return matchesSearch && matchesType && matchesDate;
    }
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'payroll':
        return 'bg-blue-100 text-blue-800';
      case 'expense':
        return 'bg-red-100 text-red-800';
      case 'income':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleRefreshTransactions = () => {
    console.log("Refreshing transactions...");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Financial Transactions</h1>
        <Button 
          className="bg-admin-purple hover:bg-admin-light-purple"
          onClick={() => setIsAddDialogOpen(true)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Transaction
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" onValueChange={setActiveTab}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="payroll">Payroll</TabsTrigger>
                <TabsTrigger value="income">Income</TabsTrigger>
                <TabsTrigger value="expense">Expenses</TabsTrigger>
              </TabsList>

              <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                <div className="relative w-full md:w-auto">
                  <Search className="absolute left-3 text-gray-400" size={18} />
                  <Input
                    placeholder="Search transactions..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <Input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-full md:w-auto"
                />
              </div>
            </div>

            <TabsContent value="all" className="mt-0">
              <TransactionTable 
                transactions={filteredTransactions} 
                getTypeColor={getTypeColor}
              />
            </TabsContent>
            
            <TabsContent value="payroll" className="mt-0">
              <TransactionTable 
                transactions={filteredTransactions} 
                getTypeColor={getTypeColor}
              />
            </TabsContent>
            
            <TabsContent value="income" className="mt-0">
              <TransactionTable 
                transactions={filteredTransactions} 
                getTypeColor={getTypeColor}
              />
            </TabsContent>
            
            <TabsContent value="expense" className="mt-0">
              <TransactionTable 
                transactions={filteredTransactions} 
                getTypeColor={getTypeColor}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <AddTransactionDialog 
        open={isAddDialogOpen} 
        onOpenChange={setIsAddDialogOpen}
        onSuccess={handleRefreshTransactions}
      />
    </div>
  );
};

interface TransactionTableProps {
  transactions: Transaction[];
  getTypeColor: (type: string) => string;
}

const TransactionTable = ({ 
  transactions, 
  getTypeColor 
}: TransactionTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4">ID</th>
            <th className="text-left py-3 px-4">Date</th>
            <th className="text-left py-3 px-4">Type</th>
            <th className="text-left py-3 px-4">Description</th>
            <th className="text-left py-3 px-4">From/Employee</th>
            <th className="text-left py-3 px-4">To/Department</th>
            <th className="text-right py-3 px-4">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={7} className="py-4 text-center text-gray-500">
                No transactions found
              </td>
            </tr>
          ) : (
            transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 font-mono text-sm">{transaction.id}</td>
                <td className="py-3 px-4">{transaction.date}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(transaction.type)}`}>
                    {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4">{transaction.description}</td>
                <td className="py-3 px-4">
                  {transaction.type === 'payroll' 
                    ? transaction.employeeName 
                    : transaction.from}
                </td>
                <td className="py-3 px-4">
                  {transaction.type === 'payroll' 
                    ? transaction.departmentName
                    : transaction.to}
                </td>
                <td className="py-3 px-4 text-right font-medium">
                  ${transaction.amount.toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Transactions;
