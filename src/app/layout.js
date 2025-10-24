import "./globals.css";

export const metadata = {
  title: "Harshitha | Cloud Portfolio",
  description: "Personal portfolio website",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
