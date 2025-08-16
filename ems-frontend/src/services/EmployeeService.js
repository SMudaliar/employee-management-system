import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8082/api/employees";

export const listEmployees = () =>
  axios.get(REST_API_BASE_URL + "/view-all-employee");

export const createEmployee = (employee) =>
  axios.post(REST_API_BASE_URL + "/create-employee", employee);

export const getEmployeeById = (id) => axios.get(`${REST_API_BASE_URL}/${id}`);

export const updateEmployee = (id, employee) =>
  axios.put(`${REST_API_BASE_URL}/${id}`, employee);

export const deleteEmployee = (id) => axios.delete(`${REST_API_BASE_URL}/${id}`);