"use client";

import CustomMantineProvider from "./MantineProvider";
import CustomQueryClientProvider from "./QueryClientProvider";
import { Notifications } from "@mantine/notifications";
import { ModalsProvider } from "@mantine/modals";

export default function RootProvider({ children }) {
  return (
    <CustomMantineProvider>
      <Notifications position="top-right" />
      <ModalsProvider>
        <CustomQueryClientProvider>{children}</CustomQueryClientProvider>
      </ModalsProvider>
    </CustomMantineProvider>
  );
}
