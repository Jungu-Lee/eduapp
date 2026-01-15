document.addEventListener('DOMContentLoaded', () => {
    const checkbox = document.getElementById('checkbox');
    const body = document.body;
    const themeLabel = document.querySelector('.theme-label');

    // Theme Switch Logic
    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            themeLabel.textContent = 'NEON_ACTIVE';
            updateAccentColor('#00f3ff');
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            themeLabel.textContent = 'NEON_OFFLINE';
            updateAccentColor('#ff00ff');
        }
    });

    function updateAccentColor(color) {
        document.documentElement.style.setProperty('--accent', color);
    }

    // Add mouse move effect to the profile card
    const card = document.querySelector('.profile-card');
    
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
    });

    // Reset card position when mouse leaves
    document.addEventListener('mouseleave', () => {
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
        card.style.transition = 'all 0.5s ease';
    });

    document.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });
    
    // Typing effect for the terminal footer
    const footer = document.querySelector('.terminal-footer p');
    const originalText = footer.textContent;
    footer.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            footer.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    typeWriter();
});
