document.addEventListener('DOMContentLoaded', function() {
    const surpriseBtn = document.getElementById('surpriseBtn');
    const heartContainer = document.getElementById('heartContainer');
    let clickCount = 0;
    let isButtonEscaping = false;

    resetButtonPosition();

    surpriseBtn.addEventListener('click', function() {
        if (isButtonEscaping) return;

        clickCount++;

        if (clickCount < 5) {
            makeButtonEscape();
            showFakeMessage();
        } else {
            showRealSurprise();
        }
    });

    function makeButtonEscape() {
        isButtonEscaping = true;
        const btnText = surpriseBtn.querySelector('.btn-text');
        const messages = ['Ops! Tente de novo! 😅','Não consegue me pegar! 😜','Mais uma vez! 🏃‍♂️','Quase lá! 🎯'];
        btnText.textContent = messages[clickCount - 1] || 'Clique Aqui!';
        moveButtonToRandomPosition();
        setTimeout(() => { isButtonEscaping = false; }, 500); // mais rápido
    }

    function moveButtonToRandomPosition() {
        const buttonContainer = document.querySelector('.button-container');
        const maxX = window.innerWidth - 300;
        const maxY = window.innerHeight - 150;
        const randomX = Math.max(50, Math.random() * maxX);
        const randomY = Math.max(50, Math.random() * maxY);

        buttonContainer.style.position = 'fixed';
        buttonContainer.style.left = randomX + 'px';
        buttonContainer.style.top = randomY + 'px';
        buttonContainer.style.transition = 'all 0.4s ease-in-out';
    }

    function resetButtonPosition() {
        const buttonContainer = document.querySelector('.button-container');
        buttonContainer.style.position = 'static';
        buttonContainer.style.left = 'auto';
        buttonContainer.style.top = 'auto';
        buttonContainer.style.transition = 'none';
    }

    function showFakeMessage() {
        const fakeMessages = ['Haha! Pegadinha! 😄','Não foi dessa vez! 😆','Continue tentando! 💪','Você está quase lá! 🎉'];
        const message = fakeMessages[clickCount - 1] || 'Tente novamente!';
        const tempMessage = document.createElement('div');
        tempMessage.style.cssText = `
            position: fixed;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 255, 255, 0.9);
            padding: 20px 40px;
            border-radius: 15px;
            font-size: 1.5rem;
            color: #e74c3c;
            z-index: 1000;
            animation: scaleIn 0.4s ease-out;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        `;
        tempMessage.textContent = message;
        document.body.appendChild(tempMessage);
        setTimeout(() => { if (tempMessage.parentNode) tempMessage.remove(); }, 1500);
    }

    function showRealSurprise() {
        const btnText = surpriseBtn.querySelector('.btn-text');
        btnText.textContent = 'Surpresa Real! 🎉';
        const buttonContainer = document.querySelector('.button-container');
        buttonContainer.style.animation = 'fadeOut 0.5s ease-out forwards';
        if (!document.querySelector('#fadeOutStyle')) {
            const fadeOutStyle = document.createElement('style');
            fadeOutStyle.id = 'fadeOutStyle';
            fadeOutStyle.textContent = `
                @keyframes fadeOut {
                    from { opacity: 1; transform: scale(1); }
                    to { opacity: 0; transform: scale(0.5); }
                }
            `;
            document.head.appendChild(fadeOutStyle);
        }
        setTimeout(() => {
            createGiantHeart();
            showMessage();
            createConfetti();
        }, 500);
    }

    function createGiantHeart() {
        const existingHeart = document.querySelector('.giant-heart');
        if (existingHeart) existingHeart.remove();
        const giantHeart = document.createElement('div');
        giantHeart.className = 'giant-heart';
        giantHeart.innerHTML = '❤️';
        document.body.appendChild(giantHeart);
    }

    function showMessage() {
        heartContainer.classList.remove('hidden');
        const messageText = heartContainer.querySelector('h2');
        const originalText = messageText.textContent;
        messageText.textContent = '';
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                messageText.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 80);
            }
        };
        setTimeout(typeWriter, 500);
        heartContainer.addEventListener('click', function(e) {
            if (e.target === heartContainer) {
                heartContainer.classList.add('hidden');
                const existingHeart = document.querySelector('.giant-heart');
                if (existingHeart) existingHeart.remove();
                clickCount = 0;
                resetButtonPosition();
                const buttonContainer = document.querySelector('.button-container');
                buttonContainer.style.animation = '';
                buttonContainer.style.opacity = '1';
                buttonContainer.style.transform = 'scale(1)';
                const btnText = surpriseBtn.querySelector('.btn-text');
                btnText.textContent = 'Clique Aqui!';
            }
        });
    }

    function createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#ff6b9d', '#a8e6cf'];
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: ${Math.random() * 8 + 5}px;
                height: ${Math.random() * 8 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}vw;
                animation: confettiFall ${Math.random() * 2 + 2}s linear forwards;
                z-index: 998;
                pointer-events: none;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            `;
            document.body.appendChild(confetti);
            setTimeout(() => { if (confetti.parentNode) confetti.remove(); }, 4000);
        }
        if (!document.querySelector('#confettiStyle')) {
            const confettiStyle = document.createElement('style');
            confettiStyle.id = 'confettiStyle';
            confettiStyle.textContent = `
                @keyframes confettiFall {
                    to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
                }
            `;
            document.head.appendChild(confettiStyle);
        }
    }
});
