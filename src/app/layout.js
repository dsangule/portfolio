import "./globals.css";
import Background from "@/components/site/Background";

export const metadata = {
  metadataBase: new URL("https://portfolio-dsangules-projects.vercel.app"),
  title: {
    default: "Devansh Sangule — Engineer of signals, vision, games & web",
    template: "%s",
  },
  description:
    "Devansh Sangule builds software that turns signals, images, games, and web ideas into usable, inspectable products — across applied ML, computer vision, signal processing, systems, and game development.",
  openGraph: {
    title: "Devansh Sangule — Engineer of signals, vision, games & web",
    description:
      "Projects, writing, and experiments across software, vision, signal processing, games, and web products.",
    url: "https://portfolio-dsangules-projects.vercel.app",
    siteName: "Devansh Sangule",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#05050b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="grain min-h-screen antialiased">
        <Background />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
