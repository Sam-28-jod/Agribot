import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { CropAdvisor } from "@/components/CropAdvisor";
import { ChatAssistant } from "@/components/ChatAssistant";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <div id="dashboard">
          <Dashboard />
        </div>
        <div id="advisor">
          <CropAdvisor />
        </div>
        <div id="chat">
          <ChatAssistant />
        </div>
        <div id="features">
          <Features />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
