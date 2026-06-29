const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (5 + Math.random() * 5) + 's';
    particlesContainer.appendChild(particle);
}

document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    document.querySelector('.word-container').style.transform = 
        `rotateY(${x}deg) rotateX(${-y}deg)`;
    document.querySelector('.f-container').style.transform = 
        `translateY(${y * 0.5}px) rotateY(${x * 0.5}deg)`;
});