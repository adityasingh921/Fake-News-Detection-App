const BASE_URL = "http://127.0.0.1:5000";

// 🔮 Prediction
function predict() {
    let text = document.getElementById("news").value;

    // Empty check
    if (!text) {
        alert("Please enter some news text ❗");
        return;
    }

    fetch(BASE_URL + "/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: text })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText = data.result;
    })
    .catch(err => {
        console.error("Error:", err);
        document.getElementById("result").innerText = "Server Error ❌";
    });
}

// 🤖 Chatbot
function chat() {
    let msg = document.getElementById("chatInput").value;

    if (!msg) {
        alert("Type a message ❗");
        return;
    }

    fetch(BASE_URL + "/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: msg })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("chatOutput").innerText = data.reply;
    })
    .catch(err => {
        console.error("Error:", err);
        document.getElementById("chatOutput").innerText = "Chatbot Error ❌";
    });
}