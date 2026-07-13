import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import ScrollProgress from "@/components/site/ScrollProgress";

export default function ArticlesLayout({ children }) {
  return (
    <>
      <ScrollProgress />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
