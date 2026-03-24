const contentBox = document.getElementById("inputText");
const outputBox = document.getElementById("output");


// FETCH
function fetchWebsite() {
  let url = document.getElementById("url").value;

  if (!url) {
    alert("Enter a valid URL");
    return;
  }

  contentBox.value = "Fetching content...";

  fetch("/fetch", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ url: url })
  })
  .then(res => res.json())
  .then(data => {
    contentBox.value = data.content;
  });
}


// SIMPLIFY
function simplifyText() {
  let text = contentBox.value;

  outputBox.innerText = "Processing...";

  fetch("/simplify", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ text: text })
  })
  .then(res => res.json())
  .then(data => {
    outputBox.innerText = data.result;
  });
}


// READ ORIGINAL
function readOriginal() {
  let text = contentBox.value;

  if (!text) {
    alert("No original content");
    return;
  }

  speechSynthesis.cancel();
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}


// READ SIMPLIFIED
function readSimplified() {
  let text = outputBox.innerText;

  if (!text || text.includes("Result")) {
    alert("No simplified content");
    return;
  }

  speechSynthesis.cancel();
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}


// FONT SIZE
let fontSize = 16;

function increaseFont() {
  if (fontSize < 28) {
    fontSize += 2;
    contentBox.style.fontSize = fontSize + "px";
    outputBox.style.fontSize = fontSize + "px";
  }
}

function decreaseFont() {
  if (fontSize > 12) {
    fontSize -= 2;
    contentBox.style.fontSize = fontSize + "px";
    outputBox.style.fontSize = fontSize + "px";
  }
}


// THEME
function toggleTheme() {
  document.body.classList.toggle("light-mode");
}