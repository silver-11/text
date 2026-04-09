document.addEventListener('DOMContentLoaded', () => {
    fetchTexts();
});

async function fetchTexts() {
    const container = document.getElementById('texts-container');

    try {
        const response = await fetch('/api/texts');
        if (!response.ok) throw new Error('Failed to fetch texts');

        const texts = await response.json();

        if (texts.length === 0) {
            container.innerHTML = '<div class="loader">No texts published yet.</div>';
            return;
        }

        container.innerHTML = '';

        texts.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'text-card animate-fade-in';
            card.style.animationDelay = `${index * 0.1}s`;

            const p = document.createElement('p');
            p.textContent = item.content;

            card.appendChild(p);
            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML = `<div class="loader" style="color: #ef4444;">Error loading texts. Please try again later.</div>`;
        console.error(error);
    }
}
