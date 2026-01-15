const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;

const talkBtn = document.getElementById("talkBtn");
const userText = document.getElementById("userText");
const aiText = document.getElementById("aiText");

talkBtn.addEventListener("click", () => {
  recognition.start();
});

recognition.onresult = (event) => {
  const speech = event.results[0][0].transcript.toLowerCase();
  userText.innerText = "You said: " + speech;

  let response = "Sorry, I don't understand that.";

  if (speech.includes("hello")) {
    response = "Hello! How can I help you today?";
  } 
  else if (speech.includes("your name")) {
    response = "My name is your web voice assistant.";
  } 
  else if (speech.includes("time")) {
    response = "The time is " + new Date().toLocaleTimeString();
  } 
  else if (speech.includes("date")) {
    response = "Today is " + new Date().toDateString();
  } 
  else if (speech.includes("how are you")) {
    response = "I am doing great, thank you.";
  }

  aiText.innerText = "Assistant: " + response;
  speak(response);
};

recognition.onerror = () => {
  speak("I did not hear you clearly. Please try again.");
};

function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 1;
  speechSynthesis.speak(speech);
}