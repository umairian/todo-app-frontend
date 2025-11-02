"use client";

import { Group, Paper, Text, ThemeIcon, SimpleGrid } from "@mantine/core";
import {
  IconChecklist,
  IconClock,
  IconProgress,
  IconCheck,
  IconAlertTriangle,
  IconFlame,
} from "@tabler/icons-react";

const stats = [
  {
    title: "Total Todos",
    icon: IconChecklist,
    color: "blue",
    key: "total",
  },
  {
    title: "Pending",
    icon: IconClock,
    color: "gray",
    key: "pending",
  },
  {
    title: "In Progress",
    icon: IconProgress,
    color: "blue",
    key: "in_progress",
  },
  {
    title: "Completed",
    icon: IconCheck,
    color: "green",
    key: "completed",
  },
  {
    title: "High Priority",
    icon: IconFlame,
    color: "red",
    key: "high_priority",
  },
  {
    title: "Overdue",
    icon: IconAlertTriangle,
    color: "orange",
    key: "overdue",
  },
];

export default function TodoStats({ statsData = {} }) {
  return (
    <SimpleGrid cols={{ base: 2, sm: 3, md: 6 }} spacing="md">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const value = statsData[stat.key] || 0;

        return (
          <Paper
            key={stat.key}
            withBorder
            p="md"
            radius="md"
            style={{ cursor: "default" }}
          >
            <Group justify="space-between">
              <div>
                <Text c="dimmed" size="xs" fw={700} tt="uppercase">
                  {stat.title}
                </Text>
                <Text fw={700} size="xl" mt="xs">
                  {value}
                </Text>
              </div>
              <ThemeIcon
                color={stat.color}
                variant="light"
                size={38}
                radius="md"
              >
                <Icon size={22} stroke={1.5} />
              </ThemeIcon>
            </Group>
          </Paper>
        );
      })}
    </SimpleGrid>
  );
}

