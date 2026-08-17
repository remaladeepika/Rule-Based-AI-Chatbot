/* =========================================================
   RULEBOT - CHATBOT JAVASCRIPT
   ========================================================= */


const chatForm = document.getElementById("chatForm");

const userInput = document.getElementById("userInput");

const chatMessages = document.getElementById("chatMessages");

const typingIndicator = document.getElementById("typingIndicator");

const sendButton = document.getElementById("sendButton");

const clearChatButton = document.getElementById("clearChat");


/* ---------- SEND MESSAGE ---------- */

chatForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addUserMessage(message);

    userInput.value = "";

    sendButton.disabled = true;

    showTyping();

    sendMessageToBot(message);

});


/* ---------- SEND TO PYTHON ---------- */

async function sendMessageToBot(message) {

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });


        if (!response.ok) {
            throw new Error("Server error");
        }


        const data = await response.json();


        setTimeout(() => {

            hideTyping();

            addBotMessage(data.response);

            sendButton.disabled = false;

            userInput.focus();

        }, 450);


    } catch (error) {

        hideTyping();

        addBotMessage(
            "Sorry! 😔 Something went wrong while connecting to the chatbot."
        );

        sendButton.disabled = false;

        console.error(error);

    }

}


/* ---------- USER MESSAGE ---------- */

function addUserMessage(message) {

    const messageElement = document.createElement("div");

    messageElement.className =
        "message user-message";


    messageElement.innerHTML = `

        <div class="message-content">

            <span class="message-name">
                You
            </span>

            <div class="message-bubble">
                ${escapeHTML(message)}
            </div>

        </div>

    `;


    chatMessages.appendChild(messageElement);

    scrollToBottom();

}


/* ---------- BOT MESSAGE ---------- */

function addBotMessage(message) {

    const messageElement = document.createElement("div");

    messageElement.className =
        "message bot-message";


    messageElement.innerHTML = `

        <div class="message-avatar">
            🤖
        </div>

        <div class="message-content">

            <span class="message-name">
                RuleBot
            </span>

            <div class="message-bubble">
                ${message}
            </div>

        </div>

    `;


    chatMessages.appendChild(messageElement);

    scrollToBottom();

    attachSuggestionEvents();

}


/* ---------- TYPING INDICATOR ---------- */

function showTyping() {

    typingIndicator.classList.add("active");

    scrollToBottom();

}


function hideTyping() {

    typingIndicator.classList.remove("active");

}


/* ---------- SCROLL ---------- */

function scrollToBottom() {

    chatMessages.scrollTo({

        top: chatMessages.scrollHeight,

        behavior: "smooth"

    });

}


/* ---------- SUGGESTION BUTTONS ---------- */

function attachSuggestionEvents() {

    const buttons =
        document.querySelectorAll(".suggestion-btn");


    buttons.forEach(button => {

        button.onclick = function () {

            const message =
                button.getAttribute("data-message");

            userInput.value = message;

            userInput.focus();

        };

    });

}


attachSuggestionEvents();


/* ---------- CLEAR CHAT ---------- */

clearChatButton.addEventListener("click", function () {

    chatMessages.innerHTML = `

        <div class="message bot-message">

            <div class="message-avatar">
                🤖
            </div>

            <div class="message-content">

                <span class="message-name">
                    RuleBot
                </span>

                <div class="message-bubble">

                    Conversation cleared! ✨

                    <br><br>

                    Hello again! How can I help you?

                </div>

            </div>

        </div>

    `;

    userInput.focus();

});


/* ---------- ENTER KEY ---------- */

userInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        event.preventDefault();

        chatForm.dispatchEvent(
            new Event("submit")
        );

    }

});


/* ---------- HTML ESCAPE ---------- */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}