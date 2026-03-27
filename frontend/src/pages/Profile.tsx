
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import UserProfileForm from '@/components/UserProfileForm';
import { Skeleton } from '@/components/ui/skeleton';
import axios from 'axios';

const Profile = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    superadmin: null,
    admin: null,
    taxauthority: null
  });
    const getSuperAdminProfile = async ()=>{
      try{
        const {data} = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/superAdmin/getMe`,{
          withCredentials:true,
        })
        setProfileData({
          superadmin: data.superadmin,
          admin: null,
          taxauthority: null
        });

      }catch(err){
        console.log(err);
      }
    }
    const getAdminProfile = async ()=>{
      try{
        const {data} = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/admin/getMe`,{
          withCredentials:true,
        })
        setProfileData({
          admin: data.admin,
          superadmin: null,
          taxauthority: null
        });

      }catch(err){
        console.log(err);
      }
    }
    const getTaxAuthorityProfile = async ()=>{
      try{
        const {data} = await axios.get(`${import.meta.env.VITE_BACKEND_SERVER}/api/tax-authority/getMe`,{
          withCredentials:true,
        })
        setProfileData({
          superadmin: null,
          admin: null,
          taxauthority: data.taxauthority,
        });

      }catch(err){
        console.log(err);
      }
    }
  const getUserType = () => {
    const path = location.pathname;
    if (path.includes('/superadmin')) return 'superadmin';
    if (path.includes('/admin')) return 'admin';
    if (path.includes('/tax')) return 'taxauthority';
    return 'admin'; // Default fallback
  };
  
  const userType = getUserType();
  
  // Simulate loading data
  useEffect(()=>{
    if(userType==='superadmin'){
      getSuperAdminProfile();
    }
    else if(userType==='admin'){
      getAdminProfile();
    }
    else{
      getTaxAuthorityProfile();
    }
  },[])
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  if (loading) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <Skeleton className="h-48 w-full rounded-t-lg" />
        <div className="pt-14">
          <Skeleton className="h-10 w-1/3" />
          <Skeleton className="h-6 w-1/4 mt-2" />
        </div>
        <Skeleton className="h-[500px] w-full" />
      </div>
    );
  }
  
  const userData = profileData[userType as keyof typeof profileData];
  
  const userRoleMap = {
    superadmin: 'Super Administrator',
    admin: 'Department Administrator',
    taxauthority: 'Tax Authority Officer'
  };
  
  return (
    <UserProfileForm 
      userType={userType as 'superadmin' | 'admin' | 'taxauthority'}
      initialProfileData={userData.profile}
      initialOrgData={userData.organization}
      canEditOrganization={userType === 'superadmin'}
      userRole={userRoleMap[userType as keyof typeof userRoleMap]}
    />
  );
};

export default Profile;
