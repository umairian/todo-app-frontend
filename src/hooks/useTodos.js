import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { todoService } from "@/services/todoService";
import { notifications } from "@mantine/notifications";

// Query keys
export const todoKeys = {
  all: ["todos"],
  lists: () => [...todoKeys.all, "list"],
  list: (filters) => [...todoKeys.lists(), filters],
  details: () => [...todoKeys.all, "detail"],
  detail: (id) => [...todoKeys.details(), id],
  stats: () => [...todoKeys.all, "stats"],
};

// Get all todos
export const useTodos = (filters = {}) => {
  return useQuery({
    queryKey: todoKeys.list(filters),
    queryFn: () => todoService.getTodos(filters),
    staleTime: 30000, // 30 seconds
  });
};

// Get single todo
export const useTodo = (id) => {
  return useQuery({
    queryKey: todoKeys.detail(id),
    queryFn: () => todoService.getTodoById(id),
    enabled: !!id,
  });
};

// Get todo stats
export const useTodoStats = () => {
  return useQuery({
    queryKey: todoKeys.stats(),
    queryFn: () => todoService.getTodoStats(),
    staleTime: 60000, // 1 minute
  });
};

// Create todo mutation
export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (todoData) => todoService.createTodo(todoData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: todoKeys.stats() });
      notifications.show({
        title: "Success",
        message: "Todo created successfully",
        color: "green",
      });
    },
    onError: (error) => {
      notifications.show({
        title: "Error",
        message: error.response?.data?.message || "Failed to create todo",
        color: "red",
      });
    },
  });
};

// Update todo mutation
export const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => todoService.updateTodo(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: todoKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: todoKeys.stats() });
      notifications.show({
        title: "Success",
        message: "Todo updated successfully",
        color: "green",
      });
    },
    onError: (error) => {
      notifications.show({
        title: "Error",
        message: error.response?.data?.message || "Failed to update todo",
        color: "red",
      });
    },
  });
};

// Delete todo mutation
export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => todoService.deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: todoKeys.stats() });
      notifications.show({
        title: "Success",
        message: "Todo deleted successfully",
        color: "green",
      });
    },
    onError: (error) => {
      notifications.show({
        title: "Error",
        message: error.response?.data?.message || "Failed to delete todo",
        color: "red",
      });
    },
  });
};

