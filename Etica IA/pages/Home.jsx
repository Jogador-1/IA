import React, { useRef } from "react";
import HeroSection from "@/components/home/HeroSection";
import TopicsSection from "@/components/home/TopicsSection";
import ChatBot from "@/components/home/ChatBot";
import Footer from "@/components/home/Footer";

export default function Home() {
  const chatRef = useRef(null);

  const scrollToChat = () => {
    chatRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <HeroSection onScrollToChat={scrollToChat} />
      <TopicsSection />
      <div ref={chatRef}>
        <ChatBot />
      </div>
      <Footer />
    </div>
  );
}