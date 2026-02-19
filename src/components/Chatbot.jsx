import { useState } from "react"


function Chatbot() {
  const [messages, setMessages] = useState([])

  const sendMessage = (e) => {
    if (e.key === "Enter") {
      setMessages([...messages, e.target.value])
      e.target.value = ""
    }
  }

  return (
    <div className="chatbox">
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className="chat-msg">
            {msg}
          </div>
        ))}
      </div>

      <input
        className="chat-input"
        placeholder="Type message..."
        onKeyDown={sendMessage}
      />
    </div>
  )
}

export default Chatbot
