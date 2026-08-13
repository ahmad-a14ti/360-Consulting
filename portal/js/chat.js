(function() {
    let chatHistory = [];
    let sessionId = null;
    let isLoading = false;
    let tipInterval = null;
    let currentTipIndex = 0;
    let hasStartedConversation = false;

    function getCurrentView() {
        const activeNav = document.querySelector('.nav-tabs li.active, .nav-link.active, [data-view].active');
        if (activeNav) {
            return activeNav.getAttribute('data-view') || activeNav.textContent.trim().toLowerCase();
        }
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('view') || 'dashboard';
    }

    function getSelectedDeal() {
        const modal = document.querySelector('.modal.show, .modal[style*="display: block"]');
        if (modal) {
            const dealName = modal.querySelector('[data-deal]');
            if (dealName) return dealName.getAttribute('data-deal');
        }
        return null;
    }

    function getRandomTip() {
        const tips = window.DEMO_DATA?.chatTips;
        if (!tips) return 'Thinking...';
        
        const prefix = tips.prefixes[Math.floor(Math.random() * tips.prefixes.length)];
        const tip = tips.tips[currentTipIndex % tips.tips.length];
        currentTipIndex++;
        
        return `${prefix} 💡 ${tip}`;
    }

    function scrollToBottom() {
        const messages = document.querySelector('.chat-messages');
        if (messages) {
            messages.scrollTop = messages.scrollHeight;
        }
    }

    function addMessage(content, role) {
        const messagesContainer = document.querySelector('.chat-messages');
        if (!messagesContainer) return;

        const existingLoading = messagesContainer.querySelector('.chat-message.loading');
        if (existingLoading) {
            existingLoading.remove();
        }

        const messageEl = document.createElement('div');
        messageEl.className = `chat-message ${role}`;
        
        if (role === 'assistant' && typeof marked !== 'undefined') {
            messageEl.innerHTML = marked.parse(content);
        } else {
            messageEl.textContent = content;
        }
        
        messagesContainer.appendChild(messageEl);
        scrollToBottom();
    }

    function showLoadingMessage() {
        const messagesContainer = document.querySelector('.chat-messages');
        if (!messagesContainer) return;

        const loadingEl = document.createElement('div');
        loadingEl.className = 'chat-message loading';
        loadingEl.innerHTML = '<div class="spinner"></div><span class="loading-text">' + getRandomTip() + '</span>';
        messagesContainer.appendChild(loadingEl);
        scrollToBottom();

        tipInterval = setInterval(() => {
            const loadingText = loadingEl.querySelector('.loading-text');
            if (loadingText) {
                loadingText.textContent = getRandomTip();
            }
        }, 2500);
    }

    function hideLoadingMessage() {
        if (tipInterval) {
            clearInterval(tipInterval);
            tipInterval = null;
        }
        const loadingEl = document.querySelector('.chat-message.loading');
        if (loadingEl) {
            loadingEl.remove();
        }
    }

    function hidePresets() {
        const presetsContainer = document.querySelector('.chat-presets');
        if (presetsContainer) {
            presetsContainer.remove();
        }
    }

    async function sendMessage(message) {
        if (!message.trim() || isLoading) return;

        if (!hasStartedConversation) {
            hasStartedConversation = true;
            hidePresets();
        }

        isLoading = true;
        setInputState(true);
        
        addMessage(message, 'user');
        chatHistory.push({ role: 'user', content: message });
        
        showLoadingMessage();

        try {
            const response = await fetch('/kP4mN8vR2x/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: message,
                    context: {
                        currentView: getCurrentView(),
                        selectedDeal: getSelectedDeal(),
                        deals: window.DEMO_DATA?.deals || {},
                        chartData: window.DEMO_DATA?.chartData || {},
                        phases: window.DEMO_DATA?.phases || [],
                        principles: window.DEMO_DATA?.principles || []
                    },
                    history: chatHistory.slice(0, -1),
                    sessionId: sessionId
                })
            });

            const data = await response.json();
            
            hideLoadingMessage();

            if (data.error) {
                addMessage('Sorry, I encountered an error. Please try again.', 'assistant');
            } else {
                addMessage(data.response, 'assistant');
                chatHistory.push({ role: 'assistant', content: data.response });
                if (data.sessionId) sessionId = data.sessionId;
            }
        } catch (error) {
            hideLoadingMessage();
            addMessage('Sorry, I could not connect to the server. Please try again.', 'assistant');
            console.error('Chat error:', error);
        }

        isLoading = false;
        setInputState(false);
    }

    function setInputState(disabled) {
        const input = document.querySelector('.chat-input');
        const sendBtn = document.querySelector('.chat-send');
        if (input) input.disabled = disabled;
        if (sendBtn) sendBtn.disabled = disabled;
    }

    function togglePanel(open) {
        const panel = document.querySelector('.chat-panel');
        const overlay = document.querySelector('.chat-overlay');
        const mainContent = document.querySelector('.main-content');
        
        if (panel) {
            if (open) {
                panel.classList.add('open');
                const input = panel.querySelector('.chat-input');
                if (input) setTimeout(() => input.focus(), 300);
            } else {
                panel.classList.remove('open');
                panel.classList.remove('expanded');
                if (mainContent) mainContent.classList.remove('chat-hidden');
            }
        }
        if (overlay) {
            overlay.classList.toggle('visible', open);
        }
    }

    function toggleExpand() {
        const panel = document.querySelector('.chat-panel');
        const mainContent = document.querySelector('.main-content');
        const expandBtn = document.querySelector('.chat-expand');
        
        if (!panel) return;
        
        const isExpanded = panel.classList.toggle('expanded');
        
        if (mainContent) {
            mainContent.classList.toggle('chat-hidden', isExpanded);
        }
        
        if (expandBtn) {
            const icon = expandBtn.querySelector('i');
            if (icon) {
                icon.className = isExpanded ? 'fas fa-compress' : 'fas fa-expand';
            }
        }
    }

    function createChatUI() {
        const triggerBtn = document.createElement('button');
        triggerBtn.className = 'chat-trigger';
        triggerBtn.innerHTML = '<i class="fas fa-comments"></i>';
        triggerBtn.setAttribute('aria-label', 'Open chat assistant');
        triggerBtn.onclick = () => togglePanel(true);

        const overlay = document.createElement('div');
        overlay.className = 'chat-overlay';
        overlay.onclick = () => togglePanel(false);

        const presets = window.DEMO_DATA?.chatPresets || [];
        const presetsHTML = presets.map(p => 
            `<button class="chat-preset-btn" data-message="${p.message || ''}">${p.label}</button>`
        ).join('');

        const panel = document.createElement('div');
        panel.className = 'chat-panel';
        panel.innerHTML = `
            <div class="chat-header">
                <h3>Playbook Assistant</h3>
                <div class="chat-header-buttons">
                    <button class="chat-expand" aria-label="Expand chat"><i class="fas fa-expand"></i></button>
                    <button class="chat-close" aria-label="Close chat">&times;</button>
                </div>
            </div>
            <div class="chat-messages">
                <div class="chat-presets">
                    <p class="chat-presets-intro">I'm your L10 Analyst. Try:</p>
                    ${presetsHTML}
                </div>
            </div>
            <div class="chat-input-area">
                <input type="text" class="chat-input" placeholder="Ask about deals, metrics, or the playbook..." />
                <button class="chat-send" aria-label="Send message"><i class="fas fa-paper-plane"></i></button>
            </div>
        `;

        document.body.appendChild(overlay);
        document.body.appendChild(panel);
        document.body.appendChild(triggerBtn);

        panel.querySelector('.chat-expand').onclick = () => toggleExpand();
        panel.querySelector('.chat-close').onclick = () => togglePanel(false);

        panel.querySelectorAll('.chat-preset-btn').forEach(btn => {
            btn.onclick = () => {
                const message = btn.getAttribute('data-message');
                const input = panel.querySelector('.chat-input');
                if (message) {
                    sendMessage(message);
                } else {
                    if (input) input.focus();
                }
            };
        });

        const input = panel.querySelector('.chat-input');
        const sendBtn = panel.querySelector('.chat-send');

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                const message = input.value;
                input.value = '';
                sendMessage(message);
            }
        });

        sendBtn.onclick = () => {
            const message = input.value;
            input.value = '';
            sendMessage(message);
        };

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                togglePanel(false);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createChatUI);
    } else {
        createChatUI();
    }
})();
