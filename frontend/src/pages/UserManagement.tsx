
import { useState,useEffect} from 'react';
import api from '@/api/axios.tsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Trash2, Mail, Phone, Building } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

interface User {
  name: string;
  email: string;
  phoneNumber: string;
  designation?: string;
  organization: {
    name: string;
  };
}

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<{ email: string, type: 'admin' | 'taxAuthority' } | null>(null);
  const { toast } = useToast();
  const [admins, setAdmins] = useState<User[]>([]);
  const [taxAuthorities, setTaxAuthorities] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [adminsRes, taxRes] = await Promise.all([
          api.get("/api/superAdmin/get-all-admins"),
          api.get("/api/superAdmin/get-all-taxAuthoritees")
        ]);
        console.log(adminsRes);
        setAdmins(adminsRes.data);
        setTaxAuthorities(taxRes.data);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [admins,taxAuthorities]);

  if (loading) return <div>Loading...</div>;



  const handleDelete = async () => {
    if (!selectedUser) return;
  
    try {
      const endpoint =
        selectedUser.type === 'admin'
          ? `${import.meta.env.VITE_BACKEND_SERVER}/api/admin/delete-admin/${selectedUser.email}`
          : `${import.meta.env.VITE_BACKEND_SERVER}/api/admin/delete-taxAuthoritee/${selectedUser.email}`;
  
      const response = await fetch(endpoint, {
        method: 'DELETE',
        credentials: 'include', // if you're using cookies for auth
      });
  
      if (!response.ok) throw new Error('Failed to delete user');
  
      toast({
        title: "User Deleted",
        description: `${selectedUser.type === 'admin' ? 'Admin' : 'Tax Authority'} has been removed successfully.`,
      });
  
      setSelectedUser(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete user. Please try again.",
        variant: "destructive",
      });
    }
  };
  

  const UserCard = ({ user, type }: { user: User, type: 'admin' | 'taxAuthority' }) => (
    <Card className="mb-4">
      <CardContent className="pt-6 flex items-start justify-between">
        <div className="space-y-2">
          <h3 className="font-semibold">{user.name}</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {user.email}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {user.phoneNumber}
            </div>
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              {user.organization.name}
            </div>
            {user.designation && (
              <div className="text-sm text-muted-foreground">
                Role: {user.designation}
              </div>
            )}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-red-500 hover:text-red-600 hover:bg-red-50"
          onClick={() => setSelectedUser({ email: user.email, type })}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );

  const filterUsers = (users: User[]) => {
    return users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">User Management</h1>

      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <Input
          placeholder="Search users..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Tabs defaultValue="admins">
        <TabsList className="w-full mb-6">
          <TabsTrigger value="admins" className="flex-1">Admins</TabsTrigger>
          <TabsTrigger value="taxAuthorities" className="flex-1">Tax Authorities</TabsTrigger>
        </TabsList>

        <TabsContent value="admins" className="space-y-4">
          {filterUsers(admins).map((admin) => (
            <UserCard key={admin.email} user={admin} type="admin" />
          ))}
        </TabsContent>

        <TabsContent value="taxAuthorities" className="space-y-4">
          {filterUsers(taxAuthorities).map((authority) => (
            <UserCard key={authority.email} user={authority} type="taxAuthority" />
          ))}
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The user will lose all access to the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UserManagement;
