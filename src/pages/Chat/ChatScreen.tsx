// Chat Screen — Sleek, Futuristic LLM Chat UI
export const ChatScreen = () => {
  return (
    <div className="w-full h-screen   text-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-neutral-900/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary-to-br from-indigo-500 to-pink-500" />
          <div>
            <h2 className="text-lg font-semibold">AI Assistant</h2>
            <p className="text-xs opacity-60">Online · Ready to answer</p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {/* AI message */}
        <div className="flex items-start gap-3 max-w-3xl">
          <div className="w-10 h-10 rounded-xl bg-primary-to-br from-indigo-500 to-blue-500" />
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
            <p className="text-sm opacity-90">
              Hello! I'm your AI assistant. How can I help you today?
            </p>
          </div>
        </div>

        {/* User message */}
        <div className="flex items-start gap-3 max-w-3xl ml-auto flex-row-reverse">
          <div className="w-10 h-10 rounded-xl bg-primary-to-br from-pink-500 to-violet-500" />
          <div className="bg-indigo-600 p-4 rounded-2xl">
            <p className="text-sm">Tell me about quantum computing.</p>
          </div>
        </div>
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-white/10 bg-neutral-900/40 backdrop-blur-md">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <input
            placeholder="Type a message..."
            className="flex-1 p-4 rounded-xl bg-neutral-800 text-white border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button className="px-5 py-3 rounded-xl bg-primary-to-r from-indigo-600 to-violet-500 font-semibold hover:scale-105 transition">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};
