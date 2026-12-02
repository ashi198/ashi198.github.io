const root = document.documentElement;
try { const saved = localStorage.getItem('theme'); if (saved === 'light' || saved === 'dark') root.dataset.theme = saved; } catch (_) {}
document.getElementById('theme')?.addEventListener('click', () => {
 const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
 root.dataset.theme = current === 'dark' ? 'light' : 'dark';
 try { localStorage.setItem('theme', root.dataset.theme); } catch (_) {}
});
