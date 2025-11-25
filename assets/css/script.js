// Photo preview
const photoInput = document.getElementById('photoInput');
const photo = document.getElementById('photo');
photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    photo.src = url;
});

// Print / Save PDF
document.getElementById('printBtn').addEventListener('click', () => {
    window.print();
});

// Download current HTML as file
document.getElementById('downloadHtml').addEventListener('click', () => {
    const doc = `<!doctype html>` + document.documentElement.outerHTML;
    const blob = new Blob([doc], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'CV-[HoTen].html';
    a.click();
    URL.revokeObjectURL(a.href);
});

// Theme toggle (light/dark)
const toggle = document.getElementById('toggleTheme');
let dark = false;
toggle.addEventListener('click', () => {
    dark = !dark;
    if (dark) {
        document.documentElement.style.setProperty('--bg', '#0b1220');
        document.documentElement.style.setProperty('--card', '#11214f');
        document.documentElement.style.setProperty('--accent', '#8ab4ff');
        document.documentElement.style.setProperty('--muted', '#9aa3b2');
        document.documentElement.style.setProperty('--text', '#9b2828ff');
        toggle.textContent = 'Chuyển sáng';
    } else {
        document.documentElement.style.setProperty('--bg', '#bbbdc4');
        document.documentElement.style.setProperty('--card', '#ffffff');
        document.documentElement.style.setProperty('--accent', '#0f6fb2');
        document.documentElement.style.setProperty('--muted', '#6b7280');
        document.documentElement.style.setProperty('--text', '#0b1220');
        toggle.textContent = 'Chuyển tối/sáng';
    }
});

// Small UX: allow Enter to create new line in contenteditable lists
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.activeElement && document.activeElement.isContentEditable) {
        document.execCommand('insertHTML', false, '');
        e.preventDefault();
    }
});