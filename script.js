document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to the card when page loads
    const card = document.querySelector('.glass-card');
    
    // Small delay to ensure smooth transition after render
    setTimeout(() => {
        card.classList.add('visible');
    }, 100);
});
