import { useState, useRef, useEffect } from "react";
import { chatAPI } from "../services/api";

function AiChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    setError("");

    // Add user message immediately
    setMessages((prev) => [...prev, { type: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await chatAPI.sendMessage(userMessage);
      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          content: response.data.response,
        },
      ]);
    } catch (err) {
      setError("Failed to get response: " + err.message);
      setMessages((prev) => [
        ...prev,
        {
          type: "error",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError("");
  };

  const suggestedQuestions = [
    "What flights are available from New York to Los Angeles?",
    "Tell me about your booking policies and cancellation terms",
    "Show me popular travel destinations for summer",
    "How can I change my existing booking?",
  ];

  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="w-full max-w-6xl h-full flex flex-col bg-white rounded-2xl shadow-2xl border-2 border-purple-200 overflow-hidden">
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(to right, #9333ea, #ec4899, #9333ea)",
          }}
          className="text-white p-8 shadow-xl"
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-4xl font-bold flex items-center space-x-3 mb-2">
                <span className="text-5xl">🤖</span>
                <span>AI Flight Assistant</span>
              </h2>
              <p className="text-purple-100 text-lg">
                Ask me anything about flights, bookings, and travel destinations
              </p>
            </div>
            <button
              onClick={clearChat}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl text-base font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              🗑️ Clear Chat
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mx-8 mt-6 p-5 bg-red-50 border-l-4 border-red-500 rounded-xl text-red-700 font-semibold text-lg shadow-lg animate-slideIn">
            ❌ {error}
          </div>
        )}

        {/* Messages Area */}
        <div
          className="flex-1 overflow-y-auto p-8 space-y-6"
          style={{
            background:
              "linear-gradient(to bottom, rgba(243, 232, 255, 0.2), rgba(252, 231, 243, 0.2))",
          }}
        >
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center animate-fadeIn">
              <div className="text-center max-w-4xl">
                <div className="text-8xl mb-8">💬</div>
                <h3 className="text-4xl font-bold text-gray-800 mb-4">
                  Start a Conversation
                </h3>
                <p className="text-gray-600 text-xl mb-10">
                  Ask me about flights, bookings, destinations, or travel
                  policies
                </p>

                {/* Suggested Questions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <p className="col-span-full text-base text-gray-500 font-bold mb-2">
                    💡 Try asking:
                  </p>
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => setInput(question)}
                      className="px-6 py-4 bg-white hover:bg-purple-50 border-2 border-purple-300 rounded-xl text-gray-700 text-base text-left transition-all duration-200 transform hover:scale-102 hover:shadow-lg font-medium"
                    >
                      💡 {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  } animate-fadeIn`}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-6 py-4 shadow-xl ${
                      msg.type === "user"
                        ? "text-white"
                        : msg.type === "error"
                        ? "bg-red-50 text-red-800 border-2 border-red-300"
                        : "bg-white text-gray-800 border-2 border-purple-300"
                    }`}
                    style={
                      msg.type === "user"
                        ? {
                            background:
                              "linear-gradient(to right, #9333ea, #ec4899)",
                          }
                        : {}
                    }
                  >
                    <div
                      className={`text-sm mb-2 font-bold ${
                        msg.type === "user"
                          ? "text-purple-100"
                          : "text-gray-500"
                      }`}
                    >
                      {msg.type === "user" ? "👤 You" : "🤖 AI Assistant"}
                    </div>
                    <div className="whitespace-pre-wrap leading-relaxed text-base font-medium">
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}

              {/* Loading Indicator */}
              {loading && (
                <div className="flex justify-start animate-fadeIn">
                  <div className="bg-white border-2 border-purple-300 rounded-2xl px-6 py-4 shadow-xl">
                    <div className="text-sm mb-2 font-bold text-gray-500">
                      🤖 AI Assistant
                    </div>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"></div>
                      <div
                        className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-8 bg-white border-t-2 border-purple-200 shadow-2xl"
        >
          <div className="flex gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message here..."
              disabled={loading}
              className="flex-1 px-6 py-5 text-lg border-2 border-purple-300 rounded-xl focus:ring-4 focus:ring-purple-500/50 focus:border-purple-500 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200 hover:border-purple-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              style={{
                background:
                  loading || !input.trim()
                    ? "#9ca3af"
                    : "linear-gradient(to right, #9333ea, #ec4899)",
              }}
              className="px-10 py-5 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {loading ? "⏳ Sending..." : "🚀 Send"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AiChat;
