"use client";

import { useState } from "react";
import {
  Container,
  Title,
  Button,
  Stack,
  SimpleGrid,
  Text,
  Center,
  Loader,
  Paper,
  Group,
  Pagination,
  Modal,
} from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { modals } from "@mantine/modals";
import TodoCard from "@/components/TodoCard";
import TodoForm from "@/components/TodoForm";
import TodoFilters from "@/components/TodoFilters";
import TodoStats from "@/components/TodoStats";
import {
  useTodos,
  useTodoStats,
  useCreateTodo,
  useUpdateTodo,
  useDeleteTodo,
} from "@/hooks/useTodos";

export default function Home() {
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    search: "",
    sortBy: "created_at",
    order: "DESC",
    page: 1,
    limit: 12,
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);

  // Queries
  const { data: todosData, isLoading: todosLoading } = useTodos(filters);
  const { data: statsData } = useTodoStats();

  // Mutations
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: 1, // Reset to first page when filters change
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      status: "",
      priority: "",
      search: "",
      sortBy: "created_at",
      order: "DESC",
      page: 1,
      limit: 12,
    });
  };

  const handlePageChange = (page) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const handleCreateClick = () => {
    setSelectedTodo(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (todo) => {
    setSelectedTodo(todo);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (values) => {
    if (selectedTodo) {
      await updateTodo.mutateAsync({
        id: selectedTodo.todo_id,
        data: values,
      });
    } else {
      await createTodo.mutateAsync(values);
    }
    setIsFormOpen(false);
    setSelectedTodo(null);
  };

  const handleDeleteClick = (id) => {
    modals.openConfirmModal({
      title: "Delete Todo",
      children: (
        <Text size="sm">
          Are you sure you want to delete this todo? This action cannot be
          undone.
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: () => deleteTodo.mutate(id),
    });
  };

  const handleStatusChange = async (id, data) => {
    await updateTodo.mutateAsync({ id, data });
  };

  return (
    <Container size="xl" py="xl">
      <Stack gap="xl">
        {/* Header */}
        <Group justify="space-between" wrap="wrap">
          <div>
            <Title order={1}>My Todos</Title>
            <Text c="dimmed" size="sm" mt="xs">
              Organize your tasks efficiently
            </Text>
          </div>
          <Button
            leftSection={<IconPlus size={18} />}
            onClick={handleCreateClick}
            size="md"
          >
            Create Todo
          </Button>
        </Group>

        {/* Stats */}
        {statsData?.stats && <TodoStats statsData={statsData.stats} />}

        {/* Filters */}
        <Paper withBorder p="md" radius="md">
          <TodoFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </Paper>

        {/* Todos List */}
        {todosLoading ? (
          <Center py="xl">
            <Loader size="lg" />
          </Center>
        ) : todosData?.todos?.length > 0 ? (
          <>
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
              {todosData.todos.map((todo) => (
                <TodoCard
                  key={todo.todo_id}
                  todo={todo}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </SimpleGrid>

            {/* Pagination */}
            {todosData.pagination.totalPages > 1 && (
              <Center mt="xl">
                <Pagination
                  total={todosData.pagination.totalPages}
                  value={filters.page}
                  onChange={handlePageChange}
                />
              </Center>
            )}
          </>
        ) : (
          <Paper withBorder p="xl" radius="md">
            <Center>
              <Stack align="center" gap="md">
                <Text size="lg" c="dimmed">
                  No todos found
                </Text>
                <Button
                  leftSection={<IconPlus size={18} />}
                  onClick={handleCreateClick}
                >
                  Create your first todo
                </Button>
              </Stack>
            </Center>
          </Paper>
        )}
      </Stack>

      {/* Todo Form Modal */}
      <TodoForm
        opened={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedTodo(null);
        }}
        onSubmit={handleFormSubmit}
        todo={selectedTodo}
        isLoading={createTodo.isPending || updateTodo.isPending}
      />
    </Container>
  );
}
