const peccyResponses = {
    tips: [
        "💡 Tip de Peccy: ¡Organiza tu inventario como Amazon organiza sus paquetes... ¡perfectamente! 😄",
        "🎯 Peccy dice: Un inventario desordenado es como un almacén sin Peccy... ¡un caos total! 😅",
        "📊 Consejo Peccy: Revisa tu stock como yo reviso los pedidos... ¡constantemente! 📱",
        "🏷️ Peccy recomienda: Etiqueta todo como Amazon etiqueta sus productos... ¡con precisión! 💖",
        "📦 Sabiduría Peccy: Un producto sin código es como yo sin mi color naranja... ¡no soy yo! 🧡"
    ],
    reminders: [
        "⏰ ¡Peccy te recuerda! Es hora de revisar tu inventario... ¡como un buen empleado de Amazon! 🤖",
        "🔔 Recordatorio Peccy: ¿Ya actualizaste las cantidades? ¡La eficiencia es clave! 😤",
        "📅 Peccy insiste: Revisa los productos con bajo stock... ¡antes de que se agoten! 🦕",
        "⚠️ Alerta Peccy: ¡Algunos productos necesitan atención! ¡Soy tu asistente, no tu jefe! 🙄",
        "🎪 Peccy te dice: ¡Es hora del show del inventario! ¡Como en los almacenes de Amazon! 🎭"
    ],
    greetings: [
        "¡Hola humano! Soy Peccy, el muñeco más famoso de Amazon 🧡😎",
        "¡Saludos! Peccy reportándose desde los almacenes virtuales... ¡y con chistes incluidos! 🚀",
        "¡Hey! Peccy aquí, directo desde Amazon para ayudarte con tu inventario! 😜"
    ],
    jokes: [
        "¿Por qué los productos nunca mienten? ¡Porque Amazon siempre entrega la verdad! 😂",
        "¿Qué le dijo un paquete a otro? ¡Nos vemos en el almacén! 📦",
        "¿Por qué Peccy es el mejor asistente? ¡Porque soy 100% Amazon Prime! 🔋"
    ]
};

const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const toggleBtn = document.getElementById('toggleChat');
const chatContainer = document.querySelector('.chatbot-container');

let isMinimized = false;

function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    if (!isUser) {
        messageDiv.innerHTML = `
            <img src="Peccy BUENA" alt="Peccy" class="message-avatar-img">
            <div class="message-content">${content}</div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-content">${content}</div>
        `;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getRandomResponse(category) {
    const responses = peccyResponses[category];
    return responses[Math.floor(Math.random() * responses.length)];
}

async function handleUserMessage(message) {
    const lowerMessage = message.toLowerCase();
    
    // Intentar respuesta inteligente con Bedrock primero
    if (typeof bedrockPeccy !== 'undefined') {
        const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
        const smartResponse = await bedrockPeccy.getIntelligentResponse(message, inventory);
        if (smartResponse) {
            return smartResponse;
        }
    }
    
    // Respuestas originales como fallback
    if (lowerMessage.includes('hola') || lowerMessage.includes('hey')) {
        return getRandomResponse('greetings');
    } else if (lowerMessage.includes('tip') || lowerMessage.includes('consejo')) {
        return getRandomResponse('tips');
    } else if (lowerMessage.includes('recordar') || lowerMessage.includes('reminder')) {
        return getRandomResponse('reminders');
    } else if (lowerMessage.includes('chiste') || lowerMessage.includes('broma')) {
        return getRandomResponse('jokes');
    } else {
        return "🤔 Peccy con IA piensa... ¡Pregúntame sobre stock, categorías, o análisis del inventario! 🤖";
    }
}

sendBtn.addEventListener('click', () => {
    const message = userInput.value.trim();
    if (message) {
        addMessage(message, true);
        userInput.value = '';
        
        setTimeout(async () => {
            const response = await handleUserMessage(message);
            addMessage(response);
        }, 500);
    }
});

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendBtn.click();
    }
});

toggleBtn.addEventListener('click', () => {
    isMinimized = !isMinimized;
    chatContainer.classList.toggle('minimized', isMinimized);
    toggleBtn.textContent = isMinimized ? '💬' : '➖';
});

// Mensajes automáticos de Peccy
setInterval(() => {
    if (!isMinimized && Math.random() < 0.3) {
        const randomTip = getRandomResponse('tips');
        addMessage(randomTip);
    }
}, 30000);

// Mensaje de bienvenida después de 2 segundos
setTimeout(() => {
    addMessage("¡Soy Peccy, el muñeco naranja de Amazon! 🧡 ¡Pregúntame por tips, recordatorios o chistes! 🎉");
}, 2000);