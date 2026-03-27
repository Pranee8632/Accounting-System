import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Lock, Building, UserPlus, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import OrgSignupForm from "@/components/authentication/OrgSignupForm";
import { login, LoginCredentials } from "@/services/authService";
// import { useAuth } from "@/context/AuthContext";

// Login form schema for organization
const organizationLoginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters",
  }),
  userType: z.enum(["admin", "superadmin", "taxauthority"], {
    required_error: "Please select a user type",
  }),
});

const Index = () => {
  // const { login: authLogin } = useAuth();
  const [showOrgSignup, setShowOrgSignup] = useState(false);
  const [isOrgLoading, setIsOrgLoading] = useState(false);

  // Organization login form
  const orgLoginForm = useForm<z.infer<typeof organizationLoginSchema>>({
    resolver: zodResolver(organizationLoginSchema),
    defaultValues: {
      email: "",
      password: "",
      userType: undefined,
    },
  });

  const onOrgLoginSubmit = async (values: z.infer<typeof organizationLoginSchema>) => {
    setIsOrgLoading(true);
    try {
      const credentials: LoginCredentials = {
        email: values.email.trim().toLowerCase(), // normalize
        password: values.password,
        userType: values.userType,
      };
  
      await login(credentials);
  
      toast({
        title: "Login successful",
        description: `Logged in as ${values.userType}`,
      });
      window.location.reload();
      // Optionally navigate to dashboard here
    } catch (error: any) {
      toast({
        title: "Login failed",
        description: error.message || "Please check your credentials",
        variant: "destructive",
      });
    } finally {
      setIsOrgLoading(false);
    }
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        {!showOrgSignup ? (
          <Card className="w-full shadow-lg border-t-4 border-indigo-500">
            <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
              <CardTitle className="text-2xl text-indigo-700">Organization Login</CardTitle>
              <CardDescription className="text-indigo-500">
                Log in to your organization account to access your dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Form {...orgLoginForm}>
                <form onSubmit={orgLoginForm.handleSubmit(onOrgLoginSubmit)} className="space-y-4">
                  <FormField
                    control={orgLoginForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <Input placeholder="email@example.com" className="pl-10" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={orgLoginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <Input type="password" placeholder="********" className="pl-10" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={orgLoginForm.control}
                    name="userType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>User Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white">
                              <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="superadmin">Super Admin</SelectItem>
                            <SelectItem value="taxauthority">Tax Authority</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700"
                    disabled={isOrgLoading}
                  >
                    {isOrgLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Logging in...
                      </>
                    ) : (
                      "Login"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
            <CardFooter className="flex flex-col items-center bg-gradient-to-r from-indigo-50 to-purple-50 rounded-b-lg">
              <div className="text-sm text-gray-600 mb-2">
                Super Admin? Register your organization
              </div>
              <Button 
                variant="outline" 
                onClick={() => setShowOrgSignup(true)}
                className="w-full border-indigo-300 text-indigo-700 hover:bg-indigo-100"
              >
                <UserPlus className="mr-2 h-4 w-4" />
                Sign Up as Super Admin
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <OrgSignupForm onBackToLogin={() => setShowOrgSignup(false)} />
        )}
      </div>
    </div>
  );
};

export default Index;