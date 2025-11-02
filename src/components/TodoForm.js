"use client";

import { useEffect } from "react";
import {
  Modal,
  TextInput,
  Textarea,
  Select,
  Button,
  Stack,
  Group,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { useForm, yupResolver } from "@mantine/form";
import { todoSchema } from "@/schemas/todoSchema";

const statusOptions = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

const priorityOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export default function TodoForm({ opened, onClose, onSubmit, todo, isLoading }) {
  const form = useForm({
    initialValues: {
      title: "",
      description: "",
      status: "pending",
      priority: "medium",
      due_date: null,
    },
    validate: yupResolver(todoSchema),
  });

  useEffect(() => {
    if (todo) {
      form.setValues({
        title: todo.title || "",
        description: todo.description || "",
        status: todo.status || "pending",
        priority: todo.priority || "medium",
        due_date: todo.due_date ? new Date(todo.due_date) : null,
      });
    } else {
      form.reset();
    }
  }, [todo, opened]);

  const handleSubmit = (values) => {
    const submitData = {
      ...values,
      due_date: values.due_date ? values.due_date.toISOString() : null,
    };
    onSubmit(submitData);
  };

  const handleClose = () => {
    form.reset();
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title={todo ? "Edit Todo" : "Create New Todo"}
      size="lg"
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput
            label="Title"
            placeholder="Enter todo title"
            required
            {...form.getInputProps("title")}
          />

          <Textarea
            label="Description"
            placeholder="Enter todo description (optional)"
            minRows={3}
            maxRows={6}
            {...form.getInputProps("description")}
          />

          <Group grow>
            <Select
              label="Status"
              data={statusOptions}
              required
              {...form.getInputProps("status")}
            />

            <Select
              label="Priority"
              data={priorityOptions}
              required
              {...form.getInputProps("priority")}
            />
          </Group>

          <DateInput
            label="Due Date"
            placeholder="Select due date (optional)"
            clearable
            minDate={new Date()}
            {...form.getInputProps("due_date")}
          />

          <Group justify="flex-end" mt="md">
            <Button variant="subtle" onClick={handleClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" loading={isLoading}>
              {todo ? "Update Todo" : "Create Todo"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}

