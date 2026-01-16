"use client";

import { useState, useRef, useEffect } from "react";

const LANGUAGES = [
  { code: "tunisian", name: "🇹🇳 Tunisian", flag: "🇹🇳" },
  { code: "french", name: "🇫🇷 French", flag: "🇫🇷" },
  { code: "arabic", name: "🇸🇦 Arabic", flag: "🇸🇦" },
  { code: "english", name: "🇬🇧 English", flag: "🇬🇧" },
];

const EMOJI_PACKS = {
  roasting: ["🔥", "😈", "💀", "🎯", "💥", "🚀", "⚡", "👊"],
  reactions: ["😂", "😭", "🤡", "🙈", "😏", "🤔", "😤", "😎"],
  fun: ["🎉", "🎊", "🎪", "🎭", "🎨", "🎬", "🎤", "🎸"],
};

const welcomeMessages = {
  tunisian: "السلام عليكم ورحمة الله وبركاته 🔥 نحنا هنا باش نقول لك حقيقتك بلا حنان... استعد! 😈",
  french: "Bienvenue sur le Roast Bot! 🔥 Tu as l'air motivé... ça va être drôle! 😏",
  arabic: "أهلاً وسهلاً بك! 🔥 استعد للسخرية الحقيقية... سيكون الأمر مضحكاً! 😈",
  english: "Welcome to the Roast Bot! 🔥 Ready to get roasted? Let's have some fun! 😏",
};

const loadingMessages = {
  tunisian: [
    "آآآآه... خلّيني نفكر... 😩",
    "أول مرة نسمع هذا الشي... يلا نقول حاجة 🙄",
    "انتا فاهم أنا في شغل ولا إيش 😑",
    "حتى أنا ما فيّ طاقة لروستك... بس يلا 💤",
    "خلّيني أصحّي من النوم الشوي ذاك 🛌",
  ],
  french: [
    "Ouais ouais... attends... *baille* 😩",
    "T'as vraiment besoin que je me lève pour ça? 🙄",
    "Bon d'accord... mais fais vite 😑",
    "Même pas motivé, mais allons-y... 💤",
    "Tu sais que j'étais en train de rien faire, non? 🛌",
  ],
  arabic: [
    "تمام تمام... دع لي دقيقة واحدة... 😩",
    "ليش دايماً أنت تزعج؟ يلا 🙄",
    "ما في طاقة عندي لكن خلاص 😑",
    "كنت نايم، ويقعك من النوم 💤",
    "أول مرة ترشح لروست فيك 🛌",
  ],
  english: [
    "Ugh... fine... *yawns* 😩",
    "Do you always have to bother me? 🙄",
    "Not even awake but okay, here goes... 😑",
    "You're really testing my patience right now 💤",
    "I was literally doing nothing, thanks for that 🛌",
  ],
};

const inputPlaceholders = {
  tunisian: "هاتي حاجة نقول فيها... 😏",
  french: "Vas-y, fais-moi rire... 😏",
  arabic: "قول حاجة... ولو ما في حاجة تستاهل 🙄",
  english: "Say something... if you can 😏",
};

function getLoadingMessage(language) {
  const messages = loadingMessages[language] || loadingMessages.tunisian;
  return messages[Math.floor(Math.random() * messages.length)];
}

function getWelcomeMessage(language) {
  return welcomeMessages[language] || welcomeMessages.tunisian;
}

export default function Home() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Pick a language to begin! 🎯" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [emojiCategory, setEmojiCategory] = useState("roasting");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    if (!input.trim() || loading || !selectedLanguage) return;

    const userMessage = input;
    setInput("");

    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, language: selectedLanguage }),
      });

      const data = await res.json();

      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "ya weldi السيرفر تعرّق 😵 جرّب بعد" },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>🔥 Tunisian Roast Bot</div>

      {!selectedLanguage ? (
        <div style={styles.languageSelector}>
          <div style={styles.languageSelectorTitle}>Pick Your Language Before We Roast You</div>
          <div style={styles.languageGrid}>
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                style={styles.languageButton}
                onClick={() => {
                  setSelectedLanguage(lang.code);
                  setMessages([{ sender: "bot", text: getWelcomeMessage(lang.code) }]);
                }}
              >
                {lang.flag} {lang.name}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <button
            style={styles.changeLanguageButton}
            onClick={() => {
              setSelectedLanguage(null);
              setMessages([
                { sender: "bot", text: "Pick a language to begin! 🎯" },
              ]);
            }}
          >
            🔄 Change Language
          </button>

          <div style={styles.chat}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  ...styles.message,
                  alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                  background: msg.sender === "user" ? "#2563eb" : "#1f2937",
                }}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div style={{ ...styles.message, background: "#1f2937" }}>
                {getLoadingMessage(selectedLanguage)}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={styles.inputArea}>
            <div style={styles.emojiButtonContainer}>
              <button
                style={styles.emojiToggleButton}
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                title="Add emoji"
              >
                😊
              </button>
              {showEmojiPicker && (
                <div style={styles.emojiPicker}>
                  <div style={styles.emojiCategories}>
                    {Object.keys(EMOJI_PACKS).map((category) => (
                      <button
                        key={category}
                        style={{
                          ...styles.categoryButton,
                          backgroundColor:
                            emojiCategory === category
                              ? "rgba(255, 107, 107, 0.4)"
                              : "transparent",
                        }}
                        onClick={() => setEmojiCategory(category)}
                      >
                        {category === "roasting" && "🔥"}
                        {category === "reactions" && "😂"}
                        {category === "fun" && "🎉"}
                      </button>
                    ))}
                  </div>
                  <div style={styles.emojisGrid}>
                    {EMOJI_PACKS[emojiCategory].map((emoji, idx) => (
                      <button
                        key={idx}
                        style={styles.emojiButton}
                        onClick={() => {
                          setInput(input + emoji);
                          setShowEmojiPicker(false);
                        }}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <input
              style={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder={inputPlaceholders[selectedLanguage] || "Say something..."}
            />
            <button style={styles.button} onClick={sendMessage} disabled={loading}>
              Send
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    color: "white",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
    paddingBottom: "60px",
  },
  header: {
    padding: "clamp(16px, 3vw, 24px)",
    textAlign: "center",
    fontWeight: "700",
    fontSize: "clamp(22px, 5vw, 32px)",
    background: "linear-gradient(90deg, #ff6b6b 0%, #ee5a6f 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    borderBottom: "2px solid rgba(255, 107, 107, 0.15)",
    letterSpacing: "0.5px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
  },
  languageSelector: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "clamp(20px, 5vw, 50px)",
    padding: "clamp(30px, 8vw, 80px)",
    background: "linear-gradient(180deg, rgba(15, 23, 42, 0.4) 0%, rgba(30, 41, 59, 0.4) 100%)",
  },
  languageSelectorTitle: {
    fontSize: "clamp(24px, 6vw, 40px)",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: "clamp(10px, 2vw, 30px)",
    background: "linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "0.5px",
  },
  languageGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: "clamp(14px, 3vw, 24px)",
    maxWidth: "100%",
    width: "100%",
    padding: "0 clamp(20px, 5vw, 40px)",
    boxSizing: "border-box",
    maxWidth: "800px",
  },
  languageButton: {
    padding: "clamp(18px, 4vw, 28px) clamp(16px, 3vw, 24px)",
    borderRadius: "14px",
    border: "2px solid rgba(255, 107, 107, 0.2)",
    backgroundColor: "rgba(30, 41, 59, 0.5)",
    color: "white",
    fontSize: "clamp(14px, 3vw, 18px)",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.1)",
  },
  changeLanguageButton: {
    alignSelf: "flex-start",
    margin: "clamp(12px, 2vw, 18px) clamp(16px, 3vw, 24px)",
    padding: "clamp(8px, 2vw, 11px) clamp(14px, 3vw, 18px)",
    borderRadius: "10px",
    border: "1px solid rgba(255, 107, 107, 0.25)",
    backgroundColor: "rgba(30, 41, 59, 0.7)",
    color: "white",
    fontSize: "clamp(12px, 2vw, 14px)",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.25s ease",
    backdropFilter: "blur(10px)",
  },
  chat: {
    flex: 1,
    padding: "clamp(12px, 3vw, 20px)",
    display: "flex",
    flexDirection: "column",
    gap: "clamp(10px, 2vw, 16px)",
    overflowY: "auto",
    background: "transparent",
  },
  message: {
    padding: "clamp(12px, 2.5vw, 16px) clamp(14px, 3vw, 18px)",
    borderRadius: "12px",
    maxWidth: "85%",
    fontSize: "clamp(13px, 2.5vw, 15px)",
    lineHeight: "1.6",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.25)",
    wordWrap: "break-word",
    borderLeft: "3px solid rgba(255, 107, 107, 0.4)",
  },
  inputArea: {
    display: "flex",
    padding: "clamp(12px, 2.5vw, 18px) clamp(14px, 3vw, 20px)",
    borderTop: "1px solid rgba(255, 107, 107, 0.1)",
    gap: "clamp(8px, 2vw, 12px)",
    marginBottom: "20px",
    background: "linear-gradient(90deg, rgba(15, 23, 42, 0.6) 0%, rgba(30, 41, 59, 0.6) 100%)",
    backdropFilter: "blur(12px)",
    alignItems: "center",
    borderRadius: "0",
  },
  input: {
    flex: 1,
    minWidth: "200px",
    padding: "clamp(11px, 2vw, 13px) clamp(14px, 2.5vw, 16px)",
    borderRadius: "10px",
    border: "1px solid rgba(255, 107, 107, 0.2)",
    outline: "none",
    backgroundColor: "rgba(30, 41, 59, 0.75)",
    color: "white",
    fontSize: "clamp(13px, 2.5vw, 15px)",
    transition: "all 0.3s ease",
    fontWeight: "500",
  },
  button: {
    padding: "clamp(10px, 2vw, 12px) clamp(18px, 3.5vw, 28px)",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(90deg, #ff6b6b 0%, #ee5a6f 100%)",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(255, 107, 107, 0.3)",
    fontSize: "clamp(12px, 2.5vw, 14px)",
    whiteSpace: "nowrap",
    letterSpacing: "0.3px",
  },
  emojiButtonContainer: {
    position: "relative",
  },
  emojiToggleButton: {
    padding: "clamp(8px, 2vw, 10px) clamp(10px, 2vw, 12px)",
    borderRadius: "8px",
    border: "1px solid rgba(255, 107, 107, 0.2)",
    backgroundColor: "rgba(30, 41, 59, 0.7)",
    color: "white",
    fontSize: "clamp(16px, 3vw, 20px)",
    cursor: "pointer",
    transition: "all 0.25s ease",
    backdropFilter: "blur(10px)",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
  },
  emojiPicker: {
    position: "absolute",
    bottom: "100%",
    left: "0",
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    border: "1px solid rgba(255, 107, 107, 0.2)",
    borderRadius: "12px",
    padding: "clamp(10px, 2vw, 14px)",
    marginBottom: "clamp(6px, 1vw, 10px)",
    backdropFilter: "blur(20px)",
    zIndex: "1000",
    boxShadow: "0 12px 48px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(255, 107, 107, 0.2)",
  },
  emojiCategories: {
    display: "flex",
    gap: "clamp(4px, 1vw, 8px)",
    marginBottom: "clamp(8px, 2vw, 12px)",
    borderBottom: "1px solid rgba(255, 107, 107, 0.15)",
    paddingBottom: "clamp(8px, 2vw, 10px)",
  },
  categoryButton: {
    padding: "clamp(6px, 1.5vw, 8px) clamp(8px, 2vw, 10px)",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "transparent",
    color: "white",
    fontSize: "clamp(14px, 2.5vw, 16px)",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  emojisGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "clamp(6px, 1.5vw, 8px)",
  },
  emojiButton: {
    padding: "clamp(8px, 1.5vw, 10px)",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "rgba(30, 41, 59, 0.6)",
    color: "white",
    fontSize: "clamp(18px, 4vw, 22px)",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.15)",
  },
};
