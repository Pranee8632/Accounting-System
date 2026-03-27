
import { jwtDecode } from "jwt-decode";

const API_BASE_URL = "http://localhost:5000/api";

export interface LoginCredentials {
  email: string;
  password: string;
  userType?: string;
}

export interface RegisterCredentials {
  name?: string;
  email: string;
  password: string;
  phoneNumber?: string;
  orgName?: string;
  orgEmail?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  username?: string;
}

export interface DecodedToken {
  id: string;
  role: "admin" | "superadmin" | "taxauthority" | "individual";
  exp: number;
  iat: number;
}

export const login = async (credentials: LoginCredentials): Promise<void> => {
  try {
    let endpoint = "";
    switch (credentials.userType) {
      case "superadmin":
        endpoint = `${API_BASE_URL}/auth/superAdmin/login`;
        break;
      case "admin":
        endpoint = `${API_BASE_URL}/auth/admin/login`;
        break;
      case "taxauthority":
        endpoint = `${API_BASE_URL}/auth/tax-authoritee/login`;
        break;
      default:
        throw new Error("Invalid user type");
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
      credentials: 'include', // 🔐 ensures cookies are sent
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Login failed");
    }

    // no need to return token
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};
export const registerSuperAdmin = async (credentials: RegisterCredentials): Promise<any> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/superAdmin/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
        phoneNumber: credentials.phoneNumber,
      }),
      credentials: 'include',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Registration failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
};

export const createOrganization = async (credentials: RegisterCredentials, token: string): Promise<any> => {
  try {
    const response = await fetch(`${API_BASE_URL}/superAdmin/create-organization`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        name: credentials.orgName,
        address: credentials.address,
        contactEmail: credentials.orgEmail,
        contactPhone: credentials.phoneNumber,
      }),
      credentials: 'include',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Organization creation failed");
    }

    return await response.json();
  } catch (error) {
    console.error("Organization creation error:", error);
    throw error;
  }
};

export const logout = async (): Promise<void> => {
  try {
    const token = getDecodedToken();
    let endpoint = "";
    
    if (token) {
      switch (token.role) {
        case "superadmin":
          endpoint = `${API_BASE_URL}/auth/superAdmin/logout`;
          break;
        case "admin":
          endpoint = `${API_BASE_URL}/auth/admin/logout`;
          break;
        case "taxauthority":
          endpoint = `${API_BASE_URL}/auth/tax-authoritee/logout`;
          break;
      }
      
      await fetch(endpoint, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("authToken")}`
        },
        credentials: 'include',
      });
    }
    
    localStorage.removeItem("authToken");
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
};

export const getDecodedToken = (): DecodedToken | null => {
  const token = localStorage.getItem("authToken");
  
  if (!token) return null;
  
  try {
    return jwtDecode<DecodedToken>(token);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

export const isAuthenticated = (): boolean => {
  const token = getDecodedToken();
  
  if (!token) return false;
  
  const currentTime = Date.now() / 1000;
  return token.exp > currentTime;
};

export const getUserRole = (): string | null => {
  const token = getDecodedToken();
  return token ? token.role : null;
};
