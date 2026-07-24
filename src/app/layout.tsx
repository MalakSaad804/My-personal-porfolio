import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Malak Saad Khan | AI & Computer Vision Portfolio",
  description:
    "Personal portfolio of Malak Saad Khan, Computer Science graduate specializing in Artificial Intelligence, Computer Vision, and Deep Learning.",
  keywords: [
    "Malak Saad Khan",
    "Artificial Intelligence",
    "Computer Vision",
    "Deep Learning",
    "YOLO",
    "Computer Science",
    "UET Mardan",
    "AI Engineer",
    "Machine Learning"
  ],
  authors: [{ name: "Malak Saad Khan", url: "mailto:saadinayatmalik74@gmail.com" }],
  openGraph: {
    title: "Malak Saad Khan | AI & Computer Vision",
    description:
      "AI-focused portfolio showcasing projects in Computer Vision, Deep Learning, and real-world intelligent systems.",
    url: "https://your-domain.com",
    siteName: "Malak Saad Khan Portfolio",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background-dark text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}

