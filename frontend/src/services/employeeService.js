import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

const employeeAPI = axios.create({
  baseURL: `${API_URL}/employees`,
  headers: {
    "Content-Type": "application/json"
  }
});

export const getEmployees = async () => {
  const response = await employeeAPI.get("/");

  return response.data;
};

export const getEmployeeById = async (id) => {
  const response = await employeeAPI.get(`/${id}`);

  return response.data;
};

export const createEmployee = async (employeeData) => {
  const response = await employeeAPI.post(
    "/",
    employeeData
  );

  return response.data;
};

export const updateEmployee = async (
  id,
  employeeData
) => {
  const response = await employeeAPI.put(
    `/${id}`,
    employeeData
  );

  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await employeeAPI.delete(
    `/${id}`
  );

  return response.data;
};