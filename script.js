document.addEventListener('DOMContentLoaded', () => {
    // 1. Ticker Logic
    const tickerContent = document.getElementById('live-ticker');
    const messages = [
        "Company #4092 just deployed a software patch and closed a $500 enterprise sale without human intervention",
        "Company #1021 finalized Delaware LLC registration via Stripe Atlas",
        "Agent Marketer #883 optimized Ad spend by 14% resulting in 32 new leads",
        "Company #9932 distributed $1,250 in dividends to Founder Wallet",
        "Human Safety Valve triggered: Company #2104 awaiting approval for API budget increase",
        "Company #7712 successfully arbitraged 150 digital assets with 8% margin",
        "AI Developer #992 pushed 4 commits to core logic and deployed to Vercel"
    ];

    let tickerHTML = '';
    // Duplicate to ensure smooth infinite scroll
    const combinedMessages = [...messages, ...messages];
    
    combinedMessages.forEach(msg => {
        // Highlight company numbers and amounts for a cool effect
        const formattedMsg = msg.replace(/(Company #\d+|Agent Marketer #\d+|AI Developer #\d+|\$\d+(?:,\d+)?|\d+%)/g, '<span>$1</span>');
        tickerHTML += `<div class="ticker-item">>> ${formattedMsg}</div>`;
    });
    
    tickerContent.innerHTML = tickerHTML;

    // 2. Intersection Observer for fade-in & reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add a slight stagger effect based on index in NodeList
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply initial styles to animate elements
    const animateElements = document.querySelectorAll('.template-card, .dash-feature, .flow-step, .module-item, .review-card, .pricing-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.7s cubic-bezier(0.165, 0.84, 0.44, 1), transform 0.7s cubic-bezier(0.165, 0.84, 0.44, 1)';
        observer.observe(el);
    });
    
    // 3. Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetNode = document.querySelector(targetId);
            if(targetNode) {
                window.scrollTo({
                    top: targetNode.offsetTop - 80, // Offset for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });
    });

    // 4. Chatbot Logic
    const chatToggle = document.getElementById('chat-toggle');
    const chatbotWidget = document.getElementById('chatbot');
    const closeChat = document.getElementById('close-chat');
    const sendChat = document.getElementById('send-chat');
    const chatInput = document.getElementById('chat-input');
    const chatBody = document.getElementById('chat-body');

    chatToggle.addEventListener('click', () => {
        chatbotWidget.classList.remove('hidden');
    });

    closeChat.addEventListener('click', () => {
        chatbotWidget.classList.add('hidden');
    });

    sendChat.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleChat();
    });

    function handleChat() {
        const text = chatInput.value.trim();
        if(!text) return;

        // User message
        const userDiv = document.createElement('div');
        userDiv.className = 'user-msg';
        userDiv.textContent = text;
        chatBody.appendChild(userDiv);
        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;

        // Bot reply (mock)
        setTimeout(() => {
            const botDiv = document.createElement('div');
            botDiv.className = 'bot-msg';
            botDiv.textContent = 'Our agents are currently analyzing your query... Please check your dashboard for updates.';
            chatBody.appendChild(botDiv);
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 800);
    }
});
