const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];

const names = ['Abby', 'AJ', 'Alicia', 'Anastasia', 'Asha', 'Bailey', 'Carla', 'Chevron', 'Daniel', 'Danielle', 'Dominic', 'Elizabeth', 'Jeremy', 'Jess', 'Johanna', 'Jordan', 'Juan', 'Karthika', 'Komal', 'Kristen', 'Leanne', 'Mahesh', 'Michael', 'Paul', 'Petra', 'Rakhee', 'Rayan', 'Ritchie', 'Safia', 'Samaira', 'Sarah', 'Satish', 'Sean', 'Simon', 'Sofia', 'Tom', 'Victoria', 'Victor', 'Vivien', 'Zack'];

const SPIN_DURATION = 8500;

let rotation = 0;
let isSpinning = false;

function renderWheel() {
    const segmentsContainer = document.getElementById('segments');
    segmentsContainer.innerHTML = '';

    names.forEach((name, index) => {
        const angle = (360 / names.length) * index;
        const nextAngle = (360 / names.length) * (index + 1);

        const x1 = 100 + 95 * Math.cos((angle - 90) * Math.PI / 180);
        const y1 = 100 + 95 * Math.sin((angle - 90) * Math.PI / 180);
        const x2 = 100 + 95 * Math.cos((nextAngle - 90) * Math.PI / 180);
        const y2 = 100 + 95 * Math.sin((nextAngle - 90) * Math.PI / 180);

        const largeArc = 360 / names.length > 180 ? 1 : 0;
        const pathData = `M 100 100 L ${x1} ${y1} A 95 95 0 ${largeArc} 1 ${x2} ${y2} Z`;

        const textAngle = angle + (360 / names.length) / 2;
        const textX = 100 + 65 * Math.cos((textAngle - 90) * Math.PI / 180);
        const textY = 100 + 65 * Math.sin((textAngle - 90) * Math.PI / 180);

        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathData);
        path.setAttribute('fill', colors[index % colors.length]);
        path.setAttribute('stroke', '#333');
        path.setAttribute('stroke-width', '1');

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', textX);
        text.setAttribute('y', textY);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('fill', 'white');

        let fontSize = 5;
        if (names.length < 30) fontSize = 6;
        if (names.length < 20) fontSize = 7;
        if (names.length < 10) fontSize = 9;
        if (name.length > 10) fontSize = Math.max(4, fontSize - 1);

        text.setAttribute('font-size', fontSize);
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('transform', `rotate(${textAngle - 90}, ${textX}, ${textY})`);
        text.textContent = name;

        g.appendChild(path);
        g.appendChild(text);
        segmentsContainer.appendChild(g);
    });
}

function spinWheel() {
    if (isSpinning) return;

    isSpinning = true;
    document.getElementById('winnerBox').classList.add('hidden');
    document.getElementById('spinBtn').disabled = true;
    document.getElementById('spinBtn').textContent = '🎮 Spinning...';

const spins = 4 + Math.random() * 2;
    const randomDegree = Math.random() * 360;
    const totalRotation = rotation + spins * 360 + randomDegree;

    const wheel = document.getElementById('wheel');
    wheel.style.transition = `transform ${SPIN_DURATION}ms cubic-bezier(0.17, 0.67, 0.12, 0.99)`;
    wheel.style.transform = `rotate(${totalRotation}deg)`;
    rotation = totalRotation;

    setTimeout(() => {
        const normalizedRotation = totalRotation % 360;
        const segmentAngle = 360 / names.length;
        const winningIndex = Math.floor((90 - normalizedRotation) / segmentAngle + names.length) % names.length;

        document.getElementById('winnerName').textContent = names[winningIndex];
        document.getElementById('winnerBox').classList.remove('hidden');

        isSpinning = false;
        document.getElementById('spinBtn').disabled = false;
        document.getElementById('spinBtn').textContent = '🎮 Spin the Wheel!';
    }, SPIN_DURATION);
}

document.getElementById('spinBtn').addEventListener('click', spinWheel);

renderWheel();
