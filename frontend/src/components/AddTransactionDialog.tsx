
import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import axios from 'axios';

// interface Employee {
//   id: string;
//   name: string;
// }

// interface Department {
//   id: string;
//   deptname: string;
// }

interface AddTransactionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const AddTransactionDialog: React.FC<AddTransactionDialogProps> = ({ 
  open, 
  onOpenChange,
  onSuccess 
}) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
  const [type, setType] = useState<'payroll' | 'expense' | 'income'>('expense');
  const [transactionType, setTransactionType] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [salary, setSalary] = useState('');
  const [bonus, setBonus] = useState('');
  const [mockEmployees,setMockEmployees] = useState(null);
  const [mockDepartments,setMockDepartments] = useState(null);

   const fetchDepartments = async () => {
        try {
          const res = await axios.get(
            `${import.meta.env.VITE_BACKEND_SERVER}/api/admin/get-departments`,
            { withCredentials: true } // if using cookies for auth
          );
          console.log(res.data);
          setMockDepartments(res.data);
        } catch (err) {
          console.error("Failed to fetch departments", err);
        }
      };
      const getEmployees  = async()=>{
        try {
          const res = await axios.get(
            `${import.meta.env.VITE_BACKEND_SERVER}/api/admin/search-employees`,
            { withCredentials: true } // if using cookies for auth
          );
          console.log(res.data);
          setMockEmployees(res.data);
        } catch (err) {
          console.error("Failed to fetch departments", err);
        }
      };
    
      useEffect(()=>{
        fetchDepartments();
        getEmployees();
      },[])
  const resetForm = () => {
    setType('expense');
    setTransactionType('');
    setAmount('');
    setDescription('');
    setFrom('');
    setTo('');
    setEmployeeId('');
    setDepartmentId('');
    setSalary('');
    setBonus('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare the data according to transaction type
      const transactionData = {
        type,
        transactionType,
        amount: parseFloat(amount),
        description,
        ...(type === 'payroll' ? {
          employeeId,
          departmentId,
          salary: parseFloat(salary || '0'),
          bonus: parseFloat(bonus || '0')
        } : {
          from,
          to
        })
      };

      console.log('Submitting transaction:', transactionData);

      const response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/add-transaction`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // add auth header if needed
          // 'Authorization': `Bearer ${yourToken}`
        },
        credentials: 'include', // include cookies if your backend uses them
        body: JSON.stringify(transactionData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add transaction');
      }
      
      // if (!response.ok) throw new Error('Failed to add transaction');
      
      toast({
        title: "Transaction Added",
        description: "Transaction has been successfully recorded.",
      });
      
      resetForm();
      onOpenChange(false);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Error adding transaction:', error);
      toast({
        title: "Error",
        description: "Failed to add transaction. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>Add New Transaction</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="type">Transaction Type</Label>
            <Select 
              value={type} 
              onValueChange={(value) => setType(value as 'payroll' | 'expense' | 'income')}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="payroll">Payroll</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
                <SelectItem value="income">Income</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="transactionType">Transaction Category</Label>
            <Input 
              id="transactionType" 
              placeholder="Salary, Office Supplies, Client Payment, etc."
              value={transactionType}
              onChange={(e) => setTransactionType(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount ($)</Label>
            <Input 
              id="amount" 
              type="number" 
              placeholder="0.00" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              min="0.01"
              step="0.01"
            />
          </div>

          {type === 'payroll' ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="employee">Employee</Label>
                  <Select value={employeeId} onValueChange={setEmployeeId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockEmployees.map((emp) => (
                        <SelectItem key={emp._id} value={emp._id}>
                          {emp.empname}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select value={departmentId} onValueChange={setDepartmentId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockDepartments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="salary">Salary</Label>
                  <Input 
                    id="salary" 
                    type="number" 
                    placeholder="0.00" 
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    required
                    min="0"
                    step="0.01"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bonus">Bonus (Optional)</Label>
                  <Input 
                    id="bonus" 
                    type="number" 
                    placeholder="0.00" 
                    value={bonus}
                    onChange={(e) => setBonus(e.target.value)}
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="from">From</Label>
                <Input 
                  id="from" 
                  placeholder="Source" 
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="to">To</Label>
                <Input 
                  id="to" 
                  placeholder="Destination" 
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              placeholder="Enter transaction details..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button 
              type="button" 
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-admin-purple hover:bg-admin-light-purple"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Add Transaction'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddTransactionDialog;
