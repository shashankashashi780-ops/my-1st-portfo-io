// typing effect
const roles = ["Aspiring Developer", "BCA Student", "Tech Enthusiast"];
let i = 0, j = 0, current = "", del = false;

function type() {
  if (!del && j <= roles[i].length) {
    current = roles[i].substring(0, j++);
  } else if (del && j >= 0) {
    current = roles[i].substring(0, j--);
  }

  document.getElementById("typing").innerText = current;

  if (j === roles[i].length) del = true;
  if (j === 0) { del = false; i = (i + 1) % roles.length; }

  setTimeout(type, 100);
}
type();

// scroll animation
const sections = document.querySelectorAll(".hidden");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    if (sec.getBoundingClientRect().top < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});

// voice assistant
const btn = document.getElementById("voiceBtn");
const status = document.getElementById("status");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";

  btn.onclick = () => {
    recognition.start();
    status.innerText = "Listening...";
  };

  recognition.onresult = (event) => {
    let cmd = event.results[0][0].transcript.toLowerCase();
    status.innerText = cmd;
    respond(cmd);
  };
}

function speak(text) {
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

function respond(cmd) {
  if (cmd.includes("about")) {
    document.getElementById("about").scrollIntoView();
    speak("Opening about section");
  }
  else if (cmd.includes("projects")) {
    document.getElementById("projects").scrollIntoView();
    speak("Opening projects");
  }
  else if (cmd.includes("skills")) {
    document.getElementById("skills").scrollIntoView();
    speak("Opening skills");
  }
  else if (cmd.includes("contact")) {
    document.getElementById("contact").scrollIntoView();
    speak("Opening contact");
  }
  else if (cmd.includes("resume")) {
    window.open("resume.png");
    speak("Opening resume");
  }
  else {
    speak("Try saying about, projects, or skills");
  }
}