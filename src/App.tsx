import { Toaster } from "sonner";
import { Header, Hero, About, Achievements, Contact, Footer } from "./components/PortfolioSections";
import Projects from "./components/Projects";
import OtherProjects from "./components/OtherProjects";
import AuroraBlobs from "./components/AuroraBlobs";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "rgba(15, 17, 40, 0.9)",
            border: "1px solid rgba(139, 92, 246, 0.2)",
            color: "#e2e8f0",
            borderRadius: "12px",
            backdropFilter: "blur(12px)",
          },
        }}
      />
      <AuroraBlobs />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <OtherProjects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;