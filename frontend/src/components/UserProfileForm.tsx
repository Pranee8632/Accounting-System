
import { useState, useRef } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, Building, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import axios from 'axios';

interface ProfileData {
  name: string;
  email: string;
  phoneNumber: string;
  designation: string;
  profileImage?: string | null;
}

interface OrganizationData {
  name: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  contactEmail: string;
  contactPhone: string;
  coverImage?: string | null;
}

interface UserProfileFormProps {
  userType: 'superadmin' | 'admin' | 'taxauthority';
  initialProfileData: ProfileData;
  initialOrgData?: OrganizationData;
  canEditOrganization?: boolean;
  userRole?: string;
}

const UserProfileForm = ({
  userType,
  initialProfileData,
  initialOrgData,
  canEditOrganization = false,
  userRole = "User"
}: UserProfileFormProps) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>(initialProfileData);
  const [orgData, setOrgData] = useState<OrganizationData | undefined>(initialOrgData);
  
  const profileImageRef = useRef<HTMLInputElement>(null);
  const coverImageRef = useRef<HTMLInputElement>(null);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOrgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name.startsWith('address.')) {
      const addressField = name.split('.')[1];
      setOrgData(prev => prev ? {
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value
        }
      } : undefined);
    } else {
      setOrgData(prev => prev ? {
        ...prev,
        [name]: value
      } : undefined);
    }
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Profile Updated",
        description: "Your profile information has been updated successfully.",
        variant: "default",
      });
    }, 1000);
  };

  const handleOrgSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Organization Updated",
        description: "Organization information has been updated successfully.",
        variant: "default",
      });
    }, 1000);
  };

  const handleProfileImageClick = () => {
    profileImageRef.current?.click();
  };

  const handleCoverImageClick = () => {
    coverImageRef.current?.click();
  };

  const handleProfileImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
  
    const formData = new FormData();
    formData.append("profileImg", file);
  
    try {
      let endpoint = "";
  
      switch (userType) {
        case "superadmin":
          endpoint = "/api/superAdmin/update-profile-image";
          break;
        case "admin":
          endpoint = "/api/admin/update-profile-image";
          break;
        case "taxauthority":
          endpoint = "/api/tax-authority/update-profile-image";
          break;
        default:
          throw new Error("Invalid user type");
      }
  
      const { data } = await axios.put(
        `${import.meta.env.VITE_BACKEND_SERVER}${endpoint}`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      // Convert to preview for UI
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData((prev) => ({
          ...prev,
          [userType]: {
            ...prev[userType],
            profile: {
              ...prev[userType].profile,
              profileImage: reader.result as string,
            },
          },
        }));
      };
      reader.readAsDataURL(file);
      window.location.reload();
      toast({
        title: "Profile Image Updated",
        description: "Your profile image has been updated successfully.",
      });
    } catch (error) {
      console.error("Image update failed", error);
      toast({
        title: "Image Update Failed",
        description: "Something went wrong while updating your profile image.",
        variant: "destructive",
      });
    }
  };
  

  const handleCoverImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
  
    const formData = new FormData();
    formData.append("coverImage", file);
  
    try {
      // Make sure the user is a superAdmin before sending the request
      if (userType !== "superadmin") {
        throw new Error("Only superAdmin can update the cover image.");
      }
  
      const { data } = await axios.put(
        `${import.meta.env.VITE_BACKEND_SERVER}/api/superAdmin/update-cover-image`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      const reader = new FileReader();
      reader.onloadend = () => {
        setOrgData((prev) => (prev
          ? { ...prev, coverImage: reader.result as string }
          : undefined));
  
        toast({
          title: "Cover Image Updated",
          description: "Organization cover image has been updated successfully.",
        });
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Cover image update failed", error);
      toast({
        title: "Cover Image Update Failed",
        description: "Something went wrong while updating the organization cover image.",
        variant: "destructive",
      });
    }
  };

  // Organization Tab is visible only for superadmin or if organization data is provided
  const showOrgTab = userType === 'superadmin' || (initialOrgData && Object.keys(initialOrgData).length > 0);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="relative">
        {/* Cover Image */}
        <div 
          className="h-48 w-full rounded-t-lg bg-gray-200 bg-cover bg-center"
          style={{ backgroundImage: orgData?.coverImage ? `url(${orgData.coverImage})` : 'url(/placeholder.svg)' }}
        >
          {canEditOrganization && (
            <Button 
              variant="outline" 
              size="icon" 
              className="absolute right-4 bottom-4 bg-white"
              onClick={handleCoverImageClick}
            >
              <Camera className="h-4 w-4" />
              <input 
                type="file" 
                className="hidden" 
                ref={coverImageRef} 
                accept="image/*" 
                onChange={handleCoverImageChange} 
              />
            </Button>
          )}
        </div>
        
        {/* Profile Image */}
        <div className="absolute -bottom-12 left-8">
          <div className="relative">
            <Avatar className="h-24 w-24 border-4 border-white">
              <AvatarImage src={profileData.profileImage || "/placeholder.svg"} alt={profileData.name} />
              <AvatarFallback>{profileData.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <Button 
              variant="outline" 
              size="icon" 
              className="absolute bottom-0 right-0 bg-white"
              onClick={handleProfileImageClick}
            >
              <Camera className="h-4 w-4" />
              <input 
                type="file" 
                className="hidden" 
                ref={profileImageRef} 
                accept="image/*" 
                onChange={handleProfileImageChange} 
              />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="pt-14">
        <h1 className="text-2xl font-bold">{profileData.name}</h1>
        <p className="text-gray-500">{userRole}</p>
        {orgData && <p className="text-gray-500">{orgData.name}</p>}
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full">
          <TabsTrigger value="profile" className="flex-1">
            <User className="mr-2 h-4 w-4" />
            Personal Information
          </TabsTrigger>
          {showOrgTab && (
            <TabsTrigger value="organization" className="flex-1">
              <Building className="mr-2 h-4 w-4" />
              Organization Details
            </TabsTrigger>
          )}
        </TabsList>
        
        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    name="name"
                    value={profileData.name}
                    onChange={handleProfileChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    name="email"
                    type="email"
                    value={profileData.email}
                    onChange={handleProfileChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input 
                    id="phoneNumber" 
                    name="phoneNumber"
                    value={profileData.phoneNumber}
                    onChange={handleProfileChange}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="designation">Designation</Label>
                  <Input 
                    id="designation" 
                    name="designation"
                    value={profileData.designation}
                    onChange={handleProfileChange}
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-admin-purple hover:bg-admin-light-purple mt-4"
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save Personal Information'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
        
        {showOrgTab && orgData && (
          <TabsContent value="organization" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Organization Details</CardTitle>
                <CardDescription>View or update organization information</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleOrgSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="orgName">Organization Name</Label>
                    <Input 
                      id="orgName" 
                      name="name"
                      value={orgData.name}
                      onChange={handleOrgChange}
                      disabled={!canEditOrganization}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input 
                      id="contactEmail" 
                      name="contactEmail"
                      type="email"
                      value={orgData.contactEmail}
                      onChange={handleOrgChange}
                      disabled={!canEditOrganization}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input 
                      id="contactPhone" 
                      name="contactPhone"
                      value={orgData.contactPhone}
                      onChange={handleOrgChange}
                      disabled={!canEditOrganization}
                      required
                    />
                  </div>
                  
                  <div className="mt-6">
                    <Label className="text-lg font-semibold">Address Information</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                      <div className="space-y-2">
                        <Label htmlFor="street">Street Address</Label>
                        <Input 
                          id="street" 
                          name="address.street"
                          value={orgData.address.street}
                          onChange={handleOrgChange}
                          disabled={!canEditOrganization}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input 
                          id="city" 
                          name="address.city"
                          value={orgData.address.city}
                          onChange={handleOrgChange}
                          disabled={!canEditOrganization}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="state">State/Province</Label>
                        <Input 
                          id="state" 
                          name="address.state"
                          value={orgData.address.state}
                          onChange={handleOrgChange}
                          disabled={!canEditOrganization}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="postalCode">Postal Code</Label>
                        <Input 
                          id="postalCode" 
                          name="address.postalCode"
                          value={orgData.address.postalCode}
                          onChange={handleOrgChange}
                          disabled={!canEditOrganization}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="country">Country</Label>
                        <Input 
                          id="country" 
                          name="address.country"
                          value={orgData.address.country}
                          onChange={handleOrgChange}
                          disabled={!canEditOrganization}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  {canEditOrganization && (
                    <Button 
                      type="submit" 
                      className="w-full bg-admin-purple hover:bg-admin-light-purple mt-4"
                      disabled={isSaving}
                    >
                      {isSaving ? 'Saving...' : 'Save Organization Information'}
                    </Button>
                  )}
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default UserProfileForm;
