"use client";

import {
  Card,
  Text,
  Badge,
  Group,
  ActionIcon,
  Stack,
  Menu,
  rem,
} from "@mantine/core";
import {
  IconEdit,
  IconTrash,
  IconDots,
  IconCheck,
  IconClock,
  IconProgress,
} from "@tabler/icons-react";
import { format } from "date-fns";

const priorityColors = {
  low: "blue",
  medium: "yellow",
  high: "red",
};

const statusColors = {
  pending: "gray",
  in_progress: "blue",
  completed: "green",
};

const statusIcons = {
  pending: IconClock,
  in_progress: IconProgress,
  completed: IconCheck,
};

export default function TodoCard({ todo, onEdit, onDelete, onStatusChange }) {
  const StatusIcon = statusIcons[todo.status];

  const isOverdue =
    todo.due_date &&
    new Date(todo.due_date) < new Date() &&
    todo.status !== "completed";

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Stack gap="sm">
        <Group justify="space-between" wrap="nowrap">
          <Group gap="xs">
            <Badge color={priorityColors[todo.priority]} size="sm">
              {todo.priority}
            </Badge>
            <Badge
              color={statusColors[todo.status]}
              size="sm"
              leftSection={<StatusIcon size={12} />}
            >
              {todo.status.replace("_", " ")}
            </Badge>
            {isOverdue && (
              <Badge color="red" size="sm">
                Overdue
              </Badge>
            )}
          </Group>
          <Menu shadow="md" width={200}>
            <Menu.Target>
              <ActionIcon variant="subtle" color="gray">
                <IconDots size={16} />
              </ActionIcon>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>Actions</Menu.Label>
              {todo.status !== "completed" && (
                <Menu.Item
                  leftSection={
                    <IconCheck style={{ width: rem(14), height: rem(14) }} />
                  }
                  onClick={() =>
                    onStatusChange(todo.todo_id, {
                      status: "completed",
                    })
                  }
                >
                  Mark as Completed
                </Menu.Item>
              )}
              {todo.status !== "in_progress" && todo.status !== "completed" && (
                <Menu.Item
                  leftSection={
                    <IconProgress style={{ width: rem(14), height: rem(14) }} />
                  }
                  onClick={() =>
                    onStatusChange(todo.todo_id, {
                      status: "in_progress",
                    })
                  }
                >
                  Mark as In Progress
                </Menu.Item>
              )}
              {todo.status === "completed" && (
                <Menu.Item
                  leftSection={
                    <IconClock style={{ width: rem(14), height: rem(14) }} />
                  }
                  onClick={() =>
                    onStatusChange(todo.todo_id, {
                      status: "pending",
                    })
                  }
                >
                  Mark as Pending
                </Menu.Item>
              )}
              <Menu.Item
                leftSection={
                  <IconEdit style={{ width: rem(14), height: rem(14) }} />
                }
                onClick={() => onEdit(todo)}
              >
                Edit
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item
                color="red"
                leftSection={
                  <IconTrash style={{ width: rem(14), height: rem(14) }} />
                }
                onClick={() => onDelete(todo.todo_id)}
              >
                Delete
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>

        <div>
          <Text
            fw={500}
            size="lg"
            style={{
              textDecoration:
                todo.status === "completed" ? "line-through" : "none",
            }}
          >
            {todo.title}
          </Text>
          {todo.description && (
            <Text size="sm" c="dimmed" mt="xs" lineClamp={3}>
              {todo.description}
            </Text>
          )}
        </div>

        {todo.due_date && (
          <Group gap="xs">
            <IconClock size={16} />
            <Text size="sm" c={isOverdue ? "red" : "dimmed"}>
              Due: {format(new Date(todo.due_date), "MMM dd, yyyy")}
            </Text>
          </Group>
        )}

        <Text size="xs" c="dimmed">
          Created: {format(new Date(todo.created_at), "MMM dd, yyyy HH:mm")}
        </Text>
      </Stack>
    </Card>
  );
}

