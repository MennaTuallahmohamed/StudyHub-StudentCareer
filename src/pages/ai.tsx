import React, { useState, useEffect, useRef } from "react";
import "./ai.css";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import { Bot, User, Mic, MicOff, Paperclip, ArrowUp, Trash2, PlusSquare } from "lucide-react";

type Message = {
  text: string;
  sender: "user" | "bot";
};

type ChatSession = {
  id: string;
  title: string;
  messages: Message[];
};

const TypingIndicator = () => (
  <div className="typing-indicator">
    <span /> <span /> <span />
  </div>
);

export default function Ai() {
  const [chatHistory, setChatHistory] = useState<ChatSession[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const { transcript, listening, resetTranscript } = useSpeechRecognition();
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("chatHistorySidebar");
      if (savedHistory) {
        setChatHistory(JSON.parse(savedHistory));
      }
    } catch (error) {
      console.error("Failed to load or parse chat history:", error);
    }
  }, []);

  
  useEffect(() => {
    if (chatHistory.length > 0) {
      localStorage.setItem("chatHistorySidebar", JSON.stringify(chatHistory));
    } else {
      localStorage.removeItem("chatHistorySidebar");
    }
  }, [chatHistory]);


  useEffect(() => {
    const savedActiveId = localStorage.getItem("activeChatId");
    if (!activeChatId && savedActiveId) {
      const exists = chatHistory.some((chat) => chat.id === savedActiveId);
      if (exists) {
        setActiveChatId(savedActiveId);
      }
    }
  }, [chatHistory, activeChatId]);

  useEffect(() => {
    const activeChat = chatHistory.find((chat) => chat.id === activeChatId);
    setMessages(activeChat ? activeChat.messages : []);
    if (activeChatId) {
      localStorage.setItem("activeChatId", activeChatId);
    } else {
      localStorage.removeItem("activeChatId");
    }
  }, [activeChatId, chatHistory]);

  
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

 
  useEffect(() => {
    setInput(transcript);
  }, [transcript]);


  useEffect(() => {
    const micState = localStorage.getItem("micEnabled");
    if (micState === "true" && !listening) {
      SpeechRecognition.startListening({ continuous: true });
    }
  }, [listening]);

 
  const handleSend = async (textToSend?: string): Promise<void> => {
    const messageText = textToSend || input;
    if (!messageText.trim()) return;

    const userMessage: Message = { text: messageText, sender: "user" };
    setInput("");
    resetTranscript();
    setIsTyping(true);

    let chatId = activeChatId;
    if (!chatId) {
      chatId = Date.now().toString();
      const newChatSession: ChatSession = {
        id: chatId,
        title: messageText.substring(0, 40) + "...",
        messages: [userMessage],
      };
      setChatHistory((prev) => [newChatSession, ...prev]);
      setActiveChatId(chatId);
    } else {
      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId ? { ...chat, messages: [...chat.messages, userMessage] } : chat
        )
      );
    }

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${
          import.meta.env.VITE_GEMINI_API_KEY
        }`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: messageText }],
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const botReply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text || "can't understand the response ❌";

      const botMessage: Message = { text: botReply, sender: "bot" };

      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId ? { ...chat, messages: [...chat.messages, botMessage] } : chat
        )
      );
    } catch (error) {
      console.error("API Error:", error);
      const errorMessage: Message = {
        text: "connection to Google Gemini failed. Check connection or key. ❌",
        sender: "bot",
      };
      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId ? { ...chat, messages: [...chat.messages, errorMessage] } : chat
        )
      );
    } finally {
      setIsTyping(false);
    }
  };

  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result?.toString().split(",")[1];
      if (base64) {
        handleSendWithImage(base64, file.type, input);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSendWithImage = async (base64Image: string, mimeType: string, text: string) => {
    const userMessage: Message = { text: text || " images", sender: "user" };
    setInput("");
    resetTranscript();
    setIsTyping(true);

    let chatId = activeChatId;
    if (!chatId) {
      chatId = Date.now().toString();
      const newChat: ChatSession = {
        id: chatId,
        title: (text || "محادثة بالصورة").substring(0, 40) + "...",
        messages: [userMessage],
      };
      setChatHistory((prev) => [newChat, ...prev]);
      setActiveChatId(chatId);
    } else {
      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId ? { ...chat, messages: [...chat.messages, userMessage] } : chat
        )
      );
    }

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${
          import.meta.env.VITE_GEMINI_API_KEY
        }`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  { text: text || " send image" },
                  {
                    inline_data: {
                      mime_type: mimeType,
                      data: base64Image,
                    },
                  },
                ],
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const botReply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text || "can't understand the response ❌";

      const botMessage: Message = { text: botReply, sender: "bot" };

      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId ? { ...chat, messages: [...chat.messages, botMessage] } : chat
        )
      );
    } catch (error) {
      console.error("Image API Error:", error);
      const errorMessage: Message = {
        text: "faild to connect to Google Gemini. Check connection or key. ❌",
        sender: "bot",
      };
      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId ? { ...chat, messages: [...chat.messages, errorMessage] } : chat
        )
      );
    } finally {
      setIsTyping(false);
    }
  };

  const handleNewChat = () => {
    setActiveChatId(null);
    setMessages([]);
  };

  const handleSelectChat = (chatId: string) => {
    setActiveChatId(chatId);
  };

  const handleDeleteChat = (e: React.MouseEvent, chatIdToDelete: string) => {
    e.stopPropagation();
    const updatedHistory = chatHistory.filter((chat) => chat.id !== chatIdToDelete);
    setChatHistory(updatedHistory);

    if (activeChatId === chatIdToDelete) {
      handleNewChat();
    }
  };

  const handleVoiceToggle = (): void => {
    if (listening) {
      SpeechRecognition.stopListening();
      localStorage.setItem("micEnabled", "false");
    } else {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true });
      localStorage.setItem("micEnabled", "true");
    }
  };

  const handleAttachClick = (): void => fileInputRef.current?.click();

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 className="sidebar-title">Chat History</h2>
        </div>
        <div className="chat-history-list">
          {chatHistory.map((chat) => (
            <div
              key={chat.id}
              className={`chat-history-item ${chat.id === activeChatId ? "active" : ""}`}
              onClick={() => handleSelectChat(chat.id)}
            >
              <span className="chat-title">
                {chat.title} <small>({chat.messages.length})</small>
              </span>
              <button
                title="Delete chat"
                className="delete-chat-btn"
                onClick={(e) => handleDeleteChat(e, chat.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <div className="sidebar-footer">
          <button className="new-chat-btn" onClick={handleNewChat}>
            <PlusSquare size={20} />
            <span>New Chat</span>
          </button>
        </div>
      </aside>

      <div className="chat-area">
        <header className="chat-header">
          <Bot size={28} className="header-icon" />
          <h1 className="h1-robot">AI Assistant</h1>
        </header>

        <div className="messages-list">
          {messages.length === 0 && !isTyping && (
            <div className="welcome-container">
              <img
                src="https://i.pinimg.com/originals/88/5c/b9/885cb9c22fe028b25db7ea87b1e301cd.gif"
                alt="AI"
                className="welcome-gif"
              />
              <h2>How can I help you today?</h2>
              <div className="suggestion-chips">
                <button onClick={() => handleSend("Tell me about courses")}>
                  Tell me about courses
                </button>
                <button onClick={() => handleSend("What jobs are available?")}>
                  What jobs are available?
                </button>
                <button onClick={() => handleSend("Explain a complex topic")}>
                  Explain a complex topic
                </button>
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div key={idx} className={`message-bubble ${msg.sender}`}>
              {msg.sender === "bot" && <Bot size={24} className="avatar-icon" />}
              <div className="message-text">{msg.text}</div>
              {msg.sender === "user" && <User size={24} className="avatar-icon" />}

            
              {msg.sender === "bot" && (
                <div className="message-actions">
                  {!msg.text.includes("❌") ? (
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(msg.text);
                        alert("Copied to clipboard!");
                      }}
                      className="copy-btn"
                      title=" Copy to Clipboard"
                    >
                      📋
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        const prevUserMsg = messages[idx - 1]?.text;
                        if (prevUserMsg) handleSend(prevUserMsg);
                      }}
                      className="retry-btn"
                      title="Retry with the previous question"
                    >
                      🔁
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="message-bubble bot">
              <Bot size={24} className="avatar-icon" />
              <TypingIndicator />
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <footer className="chat-input-area">
          <div className="input-wrapper">
            <button className="icon-btn" title="Attach File" onClick={handleAttachClick}>
              <Paperclip size={20} />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              style={{ display: "none" }}
            />
            <button
              onClick={handleVoiceToggle}
              className={`icon-btn mic-btn ${listening ? "listening" : ""}`}
              title="Voice Input"
            >
              {listening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
            <input
              type="text"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (!e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }
              }}
            />
            <button onClick={() => handleSend()} className="icon-btn send-btn" title="Send Message">
              <ArrowUp size={20} />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}