import { useState } from "react";
import BookingManager from "./components/BookingManager";
import AiChat from "./components/AiChat";
import DocumentUploader from "./components/DocumentUploader";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("bookings");

  const tabs = [
    {
      id: "bookings",
      label: "Bookings",
      icon: "✈️",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: "chat",
      label: "AI Assistant",
      icon: "💬",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: "documents",
      label: "Documents",
      icon: "📄",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative bg-white/90 backdrop-blur-lg shadow-lg border-b border-gray-200/50 z-50">
        <div className="px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300">
                <span className="text-3xl">✈️</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Flight Booking AI System
                </h1>
                <p className="text-sm text-gray-500">
                  Powered by Spring AI, OpenAI & React
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="px-5 py-2.5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full flex items-center space-x-2 border-2 border-green-200 shadow-md">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
                  <div className="absolute inset-0 w-2.5 h-2.5 bg-green-400 rounded-full animate-ping"></div>
                </div>
                <span className="text-sm font-bold text-green-700">
                  Backend Online
                </span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Tab Navigation - Full Width */}
      <div className="relative px-6 lg:px-12 pt-6 pb-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden">
          <div className="grid grid-cols-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-6 text-base font-bold transition-all duration-300 relative group ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {activeTab === tab.id && (
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${tab.gradient} transition-all duration-300 shadow-lg`}
                  ></div>
                )}
                <div className="relative flex items-center justify-center space-x-3">
                  <span className="text-3xl transform group-hover:scale-110 transition-transform duration-200">
                    {tab.icon}
                  </span>
                  <span className="text-lg">{tab.label}</span>
                </div>
                {activeTab === tab.id && (
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${tab.gradient} shadow-lg`}
                  ></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <main className="relative flex-1 px-6 lg:px-12 pb-8">
        <div className="h-full transition-all duration-500 transform">
          {activeTab === "bookings" && (
            <div className="animate-fadeIn h-full">
              <BookingManager />
            </div>
          )}
          {activeTab === "chat" && (
            <div className="animate-fadeIn h-full">
              <AiChat />
            </div>
          )}
          {activeTab === "documents" && (
            <div className="animate-fadeIn h-full">
              <DocumentUploader />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative px-6 lg:px-12 pb-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-lg border border-gray-200/50">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-600">
            <span>🚀 Powered by</span>
            <span className="font-bold text-blue-600">Spring AI</span>
            <span>•</span>
            <span className="font-bold text-green-600">OpenAI</span>
            <span>•</span>
            <span className="font-bold text-purple-600">Qdrant</span>
            <span>•</span>
            <span className="font-bold text-cyan-600">React</span>
            <span className="mx-2">|</span>
            <span className="text-gray-500">Backend: localhost:8090</span>
            <span className="mx-2">|</span>
            <span className="text-gray-500">Made with ❤️</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
