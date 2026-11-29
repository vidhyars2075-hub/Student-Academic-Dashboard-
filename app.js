
/* =====================================
   CAMPUSLY - APPLICATION JAVASCRIPT
===================================== */

// 1. DARK AND LIGHT THEME

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark
        ? "☀ Switch to Light Mode"
        : "☾ Switch to Dark Mode";

    localStorage.setItem("campusly-theme", isDark ? "dark" : "light");
});

// Restore saved theme
if (localStorage.getItem("campusly-theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀ Switch to Light Mode";
}


// 2. ACADEMIC PERFORMANCE CHART

const chartCanvas = document.getElementById("performanceChart");

if (chartCanvas && window.Chart) {
    new Chart(chartCanvas, {
        type: "line",

        data: {
            labels: ["August", "September", "October", "November", "December"],

            datasets: [{
                label: "Academic Performance",
                data: [68, 74, 71, 79, 82],

                borderColor: "#7865e9",
                backgroundColor: "rgba(120,101,233,0.15)",

                fill: true,
                tension: 0.4,

                pointRadius: 5,
                pointBackgroundColor: "#7865e9"
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    display: true
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}


// 3. AI CHAT WINDOW

const chatBox = document.getElementById("chatBox");

function openAI() {
    chatBox.style.display = "block";
}

function closeAI() {
    chatBox.style.display = "none";
}


// 4. ADD CHAT MESSAGES

function addMessage(message, type) {

    const chatMessages =
        document.getElementById("chatMessages");

    const messageElement =
        document.createElement("p");

    messageElement.textContent = message;

    messageElement.style.padding = "12px";
    messageElement.style.margin = "10px 0";
    messageElement.style.borderRadius = "10px";
    messageElement.style.fontSize = "13px";
    messageElement.style.lineHeight = "1.5";

    if (type === "user") {
        messageElement.style.background = "#7865e9";
        messageElement.style.color = "white";
        messageElement.style.marginLeft = "35px";
    } else {
        messageElement.style.background = "#eeeaff";
        messageElement.style.color = "#51439e";
        messageElement.style.marginRight = "25px";
    }

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

    return messageElement;
}


// 5. REAL AI ASSISTANT CONNECTION

async function sendAIMessage(event) {

    event.preventDefault();

    const input =
        document.getElementById("userMessage");

    const sendButton =
        document.querySelector("#chatForm button");

    const message = input.value.trim();

    if (!message) return;

    // Display student's message
    addMessage(message, "user");

    input.value = "";

    const loadingMessage =
        addMessage("Campus AI is thinking...", "bot");

    sendButton.disabled = true;

    try {

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Unable to connect to AI."
            );
        }

        loadingMessage.textContent =
            data.reply || "Please try another question.";

    } catch (error) {

        loadingMessage.textContent =
            "AI connection error: " + error.message;

    } finally {

        sendButton.disabled = false;

        input.focus();

    }
}


// 6. CONNECT CHAT FORM

document
    .getElementById("chatForm")
    .addEventListener("submit", sendAIMessage);


// 7. DASHBOARD NAVIGATION

function showSection(sectionId) {

    const section =
        document.getElementById(sectionId);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


// 8. WELCOME MESSAGE

console.log(
    "Campusly Student Academic Dashboard Loaded Successfully!"
);
