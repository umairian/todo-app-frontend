import RootProvider from "@/providers/RootProvider";
import BasicAppShellLayout from "@/layouts/BasicAppShellLayout";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";
import "@/styles/global.css";

export const metadata = {
  title: "My Todo App",
  description: "A beautiful and efficient todo application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <RootProvider>
          <BasicAppShellLayout>{children}</BasicAppShellLayout>
        </RootProvider>
      </body>
    </html>
  );
}
