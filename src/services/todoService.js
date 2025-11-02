import { apiClient } from "./api/apiClient";

export const todoService = {
  // Get all todos with filters
  getTodos: async (params = {}) => {
    const response = await apiClient.get("/todos", { params });
    return response.data;
  },

  // Get todo by ID
  getTodoById: async (id) => {
    const response = await apiClient.get(`/todos/${id}`);
    return response.data;
  },

  // Create new todo
  createTodo: async (todoData) => {
    const response = await apiClient.post("/todos", todoData);
    return response.data;
  },

  // Update todo
  updateTodo: async (id, todoData) => {
    const response = await apiClient.put(`/todos/${id}`, todoData);
    return response.data;
  },

  // Delete todo
  deleteTodo: async (id) => {
    const response = await apiClient.delete(`/todos/${id}`);
    return response.data;
  },

  // Get todo statistics
  getTodoStats: async () => {
    const response = await apiClient.get("/todos/stats");
    return response.data;
  },
};

