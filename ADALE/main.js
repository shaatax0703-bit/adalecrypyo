window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progressBar").style.width = scrolled + "%";
});

// Subtle hover animations for price items
const tickerItems = document.querySelectorAll('.ticker-item');
tickerItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.borderColor = 'var(--accent-pink)';
    });
    item.addEventListener('mouseleave', () => {
        item.style.borderColor = 'var(--border-color)';
    });
});
