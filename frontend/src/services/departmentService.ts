
const API_BASE_URL = "http://localhost:5000/api";

export interface CreateDepartmentData {
  dpetname: string;
  budget: number;
  deptHead: string;
}

export const departmentService = {
  createDepartment: async (data: CreateDepartmentData): Promise<any> => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`${API_BASE_URL}/admin/create-dept`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create department");
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating department:', error);
      throw error;
    }
  }
};
