import Background from "../Background";
import ScrollProgressBar from "../ScrollProgressBar";
import Navbar from "../Nav";
import Footer from "../Footer";

const ContentLayout = ({ children }) => {
  return (
    <div className="relative flex min-h-screen flex-col bg-ink text-slate-200">
      <ScrollProgressBar />
      <Background />
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-16 pt-32">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default ContentLayout;