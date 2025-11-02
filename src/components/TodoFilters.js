"use client";

import { Group, Select, TextInput, Button } from "@mantine/core";
import { IconSearch, IconX } from "@tabler/icons-react";

const statusOptions = [
  { value: "", label: "All Status" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

const priorityOptions = [
  { value: "", label: "All Priorities" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const sortOptions = [
  { value: "created_at", label: "Created Date" },
  { value: "updated_at", label: "Updated Date" },
  { value: "due_date", label: "Due Date" },
  { value: "priority", label: "Priority" },
  { value: "title", label: "Title" },
];

const orderOptions = [
  { value: "DESC", label: "Descending" },
  { value: "ASC", label: "Ascending" },
];

export default function TodoFilters({ filters, onFilterChange, onClearFilters }) {
  const hasActiveFilters = filters.status || filters.priority || filters.search;

  return (
    <Group gap="md" wrap="wrap">
      <TextInput
        placeholder="Search todos..."
        leftSection={<IconSearch size={16} />}
        value={filters.search || ""}
        onChange={(e) => onFilterChange("search", e.target.value)}
        style={{ flex: 1, minWidth: "200px" }}
      />

      <Select
        placeholder="Status"
        data={statusOptions}
        value={filters.status || ""}
        onChange={(value) => onFilterChange("status", value)}
        clearable
        style={{ minWidth: "150px" }}
      />

      <Select
        placeholder="Priority"
        data={priorityOptions}
        value={filters.priority || ""}
        onChange={(value) => onFilterChange("priority", value)}
        clearable
        style={{ minWidth: "150px" }}
      />

      <Select
        placeholder="Sort by"
        data={sortOptions}
        value={filters.sortBy || "created_at"}
        onChange={(value) => onFilterChange("sortBy", value)}
        style={{ minWidth: "150px" }}
      />

      <Select
        placeholder="Order"
        data={orderOptions}
        value={filters.order || "DESC"}
        onChange={(value) => onFilterChange("order", value)}
        style={{ minWidth: "130px" }}
      />

      {hasActiveFilters && (
        <Button
          variant="light"
          color="gray"
          leftSection={<IconX size={16} />}
          onClick={onClearFilters}
        >
          Clear Filters
        </Button>
      )}
    </Group>
  );
}

