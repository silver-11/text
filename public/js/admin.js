document.addEventListener('DOMContentLoaded', () => {
    fetchAdminTexts();

    const form = document.getElementById('add-text-form');
    form.addEventListener('submit', handleAddText);
});

async function fetchAdminTexts() {
    const container = document.getElementById('admin-texts-container');

    try {
        const response = await fetch('/api/texts');
        if (!response.ok) throw new Error('Failed to fetch texts');

        const texts = await response.json();

        if (texts.length === 0) {
            container.innerHTML = '<div class="loader">No texts found. Add some above!</div>';
            return;
        }

        container.innerHTML = '';

        texts.forEach((item, index) => {
            const row = document.createElement('div');
            row.className = 'admin-text-item animate-fade-in';
            row.style.animationDelay = `${index * 0.05}s`;

            const p = document.createElement('p');
            p.textContent = item.content;

            const btn = document.createElement('button');
            btn.className = 'btn delete-btn';
            btn.textContent = 'Remove';
            btn.onclick = () => deleteText(item.id);

            row.appendChild(p);
            row.appendChild(btn);
            container.appendChild(row);
        });

    } catch (error) {
        container.innerHTML = `<div class="loader" style="color: #ef4444;">Error loading texts.</div>`;
        console.error(error);
    }
}

async function handleAddText(e) {
    e.preventDefault();

    const input = document.getElementById('text-input');
    const content = input.value.trim();
    const btn = e.target.querySelector('button');

    if (!content) return;

    btn.disabled = true;
    btn.textContent = 'Adding...';

    try {
        const response = await fetch('/api/texts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ content })
        });

        if (!response.ok) throw new Error('Failed to add text');

        input.value = '';
        fetchAdminTexts();
    } catch (error) {
        alert('Error adding text. Please try again.');
        console.error(error);
    } finally {
        btn.disabled = false;
        btn.textContent = 'Add Text';
    }
}

async function deleteText(id) {
    if (!confirm('Are you sure you want to remove this text?')) return;

    try {
        const response = await fetch(`/api/texts/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Failed to delete text');

        fetchAdminTexts();
    } catch (error) {
        alert('Error removing text. Please try again.');
        console.error(error);
    }
}
