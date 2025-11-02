"use client";

import { AppShell, Title, Group, Container } from "@mantine/core";
import { IconChecklist } from "@tabler/icons-react";

export default function BasicAppShellLayout({ children }) {
  return (
    <AppShell header={{ height: 70 }} padding="md">
      <AppShell.Header>
        <Container size="xl" h="100%">
          <Group h="100%" px="md">
            <IconChecklist size={32} stroke={2} />
            <Title order={2}>Todo App</Title>
          </Group>
        </Container>
      </AppShell.Header>
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
