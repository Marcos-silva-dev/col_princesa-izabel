
    // Função para alternar a visibilidade do chatbot
    function toggleChatbot() {
        const chatbot = document.getElementById('chatbot-window');
        chatbot.style.display = chatbot.style.display === 'none' || chatbot.style.display === '' ? 'block' : 'none';
    }

    // Função para enviar mensagem
    function sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        if (message) {
            addMessageToChat('user', message);
            input.value = ''; // Limpa o campo de entrada
            respondToMessage(message); // Responde à mensagem
        }
    }

    // Função para adicionar mensagem ao chat
    function addMessageToChat(sender, message) {
        const chatLog = document.getElementById('chat-log');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}`;
        messageDiv.textContent = message;
        chatLog.appendChild(messageDiv);
        chatLog.scrollTop = chatLog.scrollHeight; // Rolagem automática
    }

    // Função para responder às mensagens
    function respondToMessage(message) {
        let response = '';
        const lowerCaseMessage = message.toLowerCase();

        if (lowerCaseMessage.includes('agendamento')) {
            response = 'Para agendar uma conversa, por favor, entre em contato pelo telefone (xx) xxxx-xxxx.';
        } else if (lowerCaseMessage.includes('boletim')) {
            response = 'Você pode acessar seu boletim através do portal do aluno.';
        } else if (lowerCaseMessage.includes('matrícula')) {
            response = 'Para informações sobre matrícula, visite a página de matrícula ou entre em contato conosco.';
        } else if (lowerCaseMessage.includes('olá') || lowerCaseMessage.includes('oi')) {
            response = 'Olá! Tudo bem? Como posso ajudar você hoje?';
        } else if (lowerCaseMessage.includes('tudo bem')) {
            response = 'Estou bem, obrigado! E você?';
        } else {
            response = 'Desculpe, não entendi sua pergunta. Você pode perguntar sobre agendamentos, boletim ou matrícula.';
        }
        
        addMessageToChat('bot', response);
    }

    // Adicionando eventos aos botões
    document.getElementById('send-button').addEventListener('click', sendMessage);

    // Alternativa: Enviar mensagem ao pressionar Enter
    document.getElementById('chat-input').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            sendMessage();
        }
    });

