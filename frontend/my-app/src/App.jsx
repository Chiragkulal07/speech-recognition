import React, { useState, useRef } from "react";

function App() {
  // 🔹 React state
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef(null);
  const [data, setData] = useState(null); // store SpeechRecognition instance

  // 🔹 Start listening function
  const startListening = () => {
    // Check browser support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser!");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false; // only final results
    recognition.continuous = false;    // stop after user stops speaking

    // 🔹 Event: When user speaks
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      console.log("You said:", text);

      // 🔹 Send transcript to backend
      fetch("http://127.0.0.1:8000/ask_ollama/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Backend response:", data);
          setData(data);
        })
        .catch((err) => console.error("Error:", err));
    };

    // 🔹 Event: When recognition ends
    recognition.onend = () => {
      setListening(false);
    };

    recognition.start(); // start microphone
    recognitionRef.current = recognition;
    setListening(true);
  };

  // 🔹 Stop listening function
  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🎤 Voice Input Example</h2>
      <button
        onClick={listening ? stopListening : startListening}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          cursor: "pointer",
          backgroundColor: listening ? "red" : "green",
          color: "white",
          border: "none",
          borderRadius: "8px",
        }}
      >
        {listening ? "Stop 🎙️" : "Start 🎙️"}
      </button>
      <p style={{ marginTop: "20px" }}>
        <strong>Transcript:</strong> {data?.data.response ? data.data.response : "error in backend"}
      </p>
    </div>
  );
}

export default App;
