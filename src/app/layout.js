import "./globals.css";
import { ovo, outfit } from "./fonts";
import ClientLayout from "./ClientLayout";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "APTC Trading",
  description: "Created by Ahmed Yousry",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${ovo.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="font-outfit antialiased overflow-x-hidden leading-8 bg-white dark:bg-darkTheme dark:text-white"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <ClientLayout>{children}</ClientLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}

