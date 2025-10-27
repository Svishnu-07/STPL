// ================= DOM Elements =================
const chatBubble = document.getElementById('chat-bubble');
const chatContainer = document.getElementById('chat-container');
const closeBtn = document.getElementById('close-btn');
const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');

// ================= Load Chat History =================
let messages = JSON.parse(localStorage.getItem('stplChatHistory')) || [
    { 
        sender: 'bot', 
        text: '👋 Welcome to STPL! I\'m Vinay, your AI Agent.<br><br>' +
              '<button class="action-btn" onclick="handleQuickReply(\'Services\')">Services</button>' +
              '<button class="action-btn" onclick="handleQuickReply(\'Troubleshoot\')">Troubleshoot</button>' 
    }
];

// ================= Render Messages =================
function renderMessages() {
    chatWindow.innerHTML = '';
    messages.forEach(msg => addMessage(msg.text, msg.sender === 'user' ? 'user-message' : 'bot-message'));
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// ================= Add Message =================
function addMessage(message, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    msgDiv.innerHTML = message;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// ================= Save Messages =================
function saveMessages() {
    localStorage.setItem('stplChatHistory', JSON.stringify(messages));
}

// ================= Reset Chat =================
function resetChat() {
    messages = [
        { 
            sender: 'bot', 
            text: '👋 Welcome to STPL! I\'m Vinay, your AI Agent.<br><br>' +
                  '<button class="action-btn" onclick="handleQuickReply(\'Services\')">Services</button>' +
                  '<button class="action-btn" onclick="handleQuickReply(\'Troubleshoot\')">Troubleshoot</button>' 
        }
    ];
    saveMessages();
    renderMessages();
}

// ================= Typing Indicator =================
function showTypingIndicator() {
    typingIndicator.style.display = 'block';
    chatWindow.scrollTop = chatWindow.scrollHeight;
}
function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}

// ================= Bot Responses =================//
let afterGreeting = false; 
function getBotResponse(message) {
    const lowerMsg = message.toLowerCase().trim();
    // Greeting logic
    if (lowerMsg === 'hi' || lowerMsg === 'hello' || lowerMsg === 'hey') {
        afterGreeting = true; // enable flag
        return "Hey there! Your 'hi' just made my circuits hum with joy 😄 <br><br> I'm doing great, hope you are too! <br><br> How can I assist you today?";
    }

    // If the last message was a greeting → force this response
    if (afterGreeting) {
        afterGreeting = false; // reset flag
        return "Dear Sir/Madam, could you please type your concern? I will raise a support ticket for you.";
    }


    if (lowerMsg === 'no') {
        return "Dear Sir/Madam, could you please type your concern? I will raise a support ticket for you.";
    }

    if (lowerMsg.includes('internet') || lowerMsg.includes('wifi') || lowerMsg.includes('slowness') || lowerMsg.includes('link down') || lowerMsg.includes('network')) {
        return "Okay! Has this issue been happening for the past hour or longer?";
    }

    if (lowerMsg.includes('one hr') || lowerMsg.includes('last one hour') || lowerMsg.includes('today') || lowerMsg.includes('past')) {
        return "Can you please check your CPE device? <br><br> Also, verify if there were any power interruptions in your office.";
    }

    if (lowerMsg.includes('still') || lowerMsg.includes('still facing') || lowerMsg.includes('not resolve') || lowerMsg.includes('i checked')) {
        return `Thank you for the details. Please contact our 24/7 support:<br>
        📞 <b>040-45474747</b> or <b>+91 9515999449</b><br>
        📧 <b>support@stpl.network</b><br>
        Mention "Hyderabad cable cleanup" for priority support.`;
    }

    if (lowerMsg.includes('services')) {
        return `STPL offers the following services:<br>
        - <b>Internet Leased Lines:</b> Fast and reliable connectivity.<br>
        - <b>SIP Trunking:</b> Call recording, analytics, and monitoring.<br>
        - <b>Managed IT:</b> Complete IT infrastructure support.<br>
        - <b>Cloud Services:</b> Secure and scalable cloud solutions.<br><br>
        Type the service name (e.g., 'SIP Trunking') or type 'contact' for more help.<br>
        <button class="action-btn" onclick="handleQuickReply('SIP Trunking')">SIP Trunking</button>
        <button class="action-btn" onclick="handleQuickReply('Internet Leased Lines')">ILL</button>`;
    }

    if (lowerMsg.includes('sip trunking')) {
        return `STPL's SIP Trunking provides call recording, analytics, and real-time monitoring for improved communication.<br><br>
        Want more details? Type 'contact'.<br>
        <button class="action-btn" onclick="handleQuickReply('Contact')">Contact</button>`;
    }

    if (lowerMsg.includes('internet leased lines') || lowerMsg.includes('ill')) {
        return `STPL's Internet Leased Lines offer high-speed, reliable connectivity with dual redundancy—perfect for Hyderabad IT hubs.<br><br>
        Need a quote? Type 'contact'.<br>
        <button class="action-btn" onclick="handleQuickReply('Contact')">Contact</button>`;
    }

    if (lowerMsg.includes('managed it')) {
        return `STPL's Managed IT Services take care of your servers, storage, and cloud integration to ensure smooth operations.<br><br>
        Want more info? Type 'contact'.<br>
        <button class="action-btn" onclick="handleQuickReply('Contact')">Contact</button>`;
    }

    if (lowerMsg.includes('contact')) {
        return `You can reach STPL's 24/7 support through:<br>
        📞 <b>040-45474747</b> or <b>+91 9515999449</b><br>
        📧 <b>support@stpl.network</b><br>
        📱 WhatsApp: <b>+91 7337369746</b><br>
        🌐 Website: <a href="https://stpl.network/support" class="text-blue-600">stpl.network/support</a><br><br>
        Please share your issue for faster assistance.`;
    }

    if (lowerMsg.includes('meeting')) {
        return `Let's schedule a meeting! Please share your preferred date and time, and we’ll set it up.<br><br>
        <button class="action-btn" onclick="handleQuickReply('Contact')">Contact Support</button>`;
    }

    if (lowerMsg.includes('about') || lowerMsg.includes('stpl')) {
        return `STPL, founded in 2017, is a leading Hyderabad-based telecom provider. We specialize in Internet Leased Lines, SIP Trunking, and managed services across Telangana’s IT hubs.<br><br>
        Type 'services' or 'contact' for more details.<br>
        <button class="action-btn" onclick="handleQuickReply('Services')">Services</button>
        <button class="action-btn" onclick="handleQuickReply('Contact')">Contact</button>`;
    }

    if (lowerMsg.includes('okay') || lowerMsg.includes('thank you !') || lowerMsg.includes('thanks')) {
        return "Glad to hear that! Feel free to reach out to us anytime. 😊";
    }

    return `I'm here to help! Please try typing 'services', 'troubleshoot', or 'contact'.`;
}

// ================= Send Message =================
function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    messages.push({ sender: 'user', text: message });
    addMessage(message, 'user-message');
    userInput.value = '';
    saveMessages();

    showTypingIndicator();
    setTimeout(() => {
        const botMessage = getBotResponse(message);
        messages.push({ sender: 'bot', text: botMessage });
        addMessage(botMessage, 'bot-message');
        saveMessages();
        hideTypingIndicator();
    }, 1000);
}

// ================= Quick Reply Handler =================
function handleQuickReply(message) {
    messages.push({ sender: 'user', text: message });
    addMessage(message, 'user-message');
    saveMessages();

    showTypingIndicator();
    setTimeout(() => {
        const botMessage = getBotResponse(message);
        messages.push({ sender: 'bot', text: botMessage });
        addMessage(botMessage, 'bot-message');
        saveMessages();
        hideTypingIndicator();
    }, 1000);
}

// ================= Event Listeners =================
chatBubble.addEventListener('click', () => {
    chatContainer.style.display = 'flex';
    chatBubble.style.display = 'none';
    renderMessages();
});

closeBtn.addEventListener('click', () => {
    chatContainer.style.display = 'none';
    chatBubble.style.display = 'flex';
});

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') sendMessage();
});

// ================= Initial Render =================
renderMessages();
