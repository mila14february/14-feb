
function togglePhoto(id) {
    const photo = document.getElementById('photo-' + id);
    photo.classList.toggle('active');
    
    confetti({
        particleCount: 20,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#b33b3b', '#ff9b9b', '#ff6b6b']
    });
}

window.onload = function() {
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#b33b3b', '#ff9b9b', '#ff6b6b']
    });
    
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animation = `fadeIn 0.5s ease forwards ${index * 0.1}s`;
        card.style.opacity = '0';
    });
}

let isFourteenthOpened = false;

function togglePhoto(id) {
    const photo = document.getElementById('photo-' + id);
    photo.classList.toggle('active');
    
    confetti({
        particleCount: 20,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#b33b3b', '#ff9b9b', '#ff6b6b']
    });
    
    if (id === 14 && photo.classList.contains('active')) {
        showSecretCard();
    }
}

function showSecretCard() {

    if (document.getElementById('secret-card')) return;
    
    const grid = document.querySelector('.grid');
    
    const secretCard = document.createElement('div');
    secretCard.className = 'card secret-card';
    secretCard.id = 'secret-card';
    secretCard.onclick = goToSecretPage;
    
    secretCard.innerHTML = `
        <div class="card-front">
            <span class="number">?</span>
            <p class="reason"></p>
            <span class="hint">✨ что же там????✨</span>
        </div>
    `;
    
    grid.appendChild(secretCard);
    
    confetti({
        particleCount: 50,
        spread: 45,
        origin: { y: 0.5 }
    });
}

function goToSecretPage() {
    window.location.href = 'secret.html'; 
}