
const API_BASE_URL = "http://localhost:5000/api";

export interface CreateEmployeeData {
  empname: string;
  salary: number;
  phoneNumber: string;
  hireDate: string;
  department: string;
}

export const employeeService = {
  createEmployee: async (departmentId: string, data: CreateEmployeeData): Promise<any> => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`${API_BASE_URL}/admin/add-employee/${departmentId}`, {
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
        throw new Error(errorData.message || "Failed to create employee");
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating employee:', error);
      throw error;
    }
  }
};
