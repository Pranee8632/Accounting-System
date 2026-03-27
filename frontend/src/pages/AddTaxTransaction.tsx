
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { DollarSign, CheckCircle, AlertCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import axios from 'axios';

const AddTaxTransaction = () => {
  const { toast } = useToast();
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [departments,setDepartments] = useState([]);

  // Sample departments for the select dropdown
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
      useEffect(()=>{
        fetchDepartments();
      },[])
      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
      
        if (!amount || !description) {
          toast({
            title: "Missing fields",
            description: "Please enter both amount and description.",
            variant: "destructive",
          });
          setIsSubmitting(false);
          return;
        }
      
        try {
          const res = await axios.post(
            `${import.meta.env.VITE_BACKEND_SERVER}/api/tax-authority/add-tax-transaction`,
            {
              to: "govt",
              from: "organization",
              amount,
              description,
            },
            {
              withCredentials: true,
            }
          );
      
          toast({
            title: "Tax Transaction Added",
            description: `Successfully added tax transaction of $${parseFloat(amount).toLocaleString()}`,
            variant: "default",
          });
      
          // Reset form
          setAmount('');
          setDescription('');
          setDepartmentId('');
        } catch (error) {
          console.error("Error adding tax transaction:", error);
          toast({
            title: "Error",
            description: "Failed to add tax transaction. Please try again.",
            variant: "destructive",
          });
        } finally {
          setIsSubmitting(false);
        }
      };
      

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">Add Tax Transaction</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>New Tax Transaction</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount ($)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <Input 
                  id="amount" 
                  type="number" 
                  placeholder="0.00" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-9"
                  required
                  min="0.01"
                  step="0.01"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="department">Department (Optional)</Label>
              <Select value={departmentId} onValueChange={setDepartmentId}>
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
            
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                placeholder="Enter transaction details..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
              />
            </div>
            
            <div className="rounded-lg bg-blue-50 p-4 border border-blue-200 flex items-start gap-3">
              <div className="text-blue-500 mt-0.5">
                <AlertCircle size={18} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-blue-800">Important Information</h4>
                <p className="text-sm text-blue-700 mt-1">
                  This will record a new tax transaction in the system. Make sure all the information is accurate before submitting.
                </p>
              </div>
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-admin-purple hover:bg-admin-light-purple"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Add Tax Transaction'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddTaxTransaction;
