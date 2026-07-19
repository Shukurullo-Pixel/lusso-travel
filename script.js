document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to the card when page loads
    const card = document.querySelector('.glass-card');
    
    // Small delay to ensure smooth transition after render
    setTimeout(() => {
        card.classList.add('visible');
    }, 100);

    // Track Telegram Button Click (Frontend Pixel + Backend CAPI)
    const telegramBtn = document.querySelector('.telegram-btn');
    if (telegramBtn) {
        telegramBtn.addEventListener('click', () => {
            // 1. Frontend Facebook Pixel Event
            if (typeof fbq === 'function') {
                fbq('track', 'Contact', {
                    content_name: 'Telegram channel visit',
                    content_category: 'Travel'
                });
            }
            
            // 2. Server-side CAPI Event (Backend)
            fetch('/api/track', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    eventName: 'Contact',
                    eventUrl: window.location.href,
                    userAgent: navigator.userAgent
                })
            }).catch(err => console.error('CAPI Error:', err));
        });
    }
});