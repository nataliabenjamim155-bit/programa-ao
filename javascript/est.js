



const searchEl = document.getElementById('search');
const table = document.getElementById('dataTable');
const tbody = table.querySelector('tbody');
const rows = Array.from(tbody.querySelectorAll('tr'));

searchEl.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    rows.forEach(r => {
        const text = r.innerText.toLowerCase();
        r.style.display = text.includes(q) ? '' : 'none';
    });
});

const headerCells = Array.from(table.querySelectorAll('thead th'));
let sortState = { key: null, dir: 0 };

function compareText(a, b) {
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

headerCells.forEach(h => {
    h.addEventListener('click', () => {
        const key = h.dataset.key || null;
        if (!key) return;

        if (sortState.key !== key) sortState = { key, dir: 1 };
        else sortState.dir = sortState.dir === 1 ? -1 : (sortState.dir === -1 ? 0 : 1);

        headerCells.forEach(x => x.querySelector('.muted').textContent = '↕');

        if (sortState.dir === 0) {
            rows.forEach(r => tbody.appendChild(r));
            h.querySelector('.muted').textContent = '↕';
            return;
        }

        h.querySelector('.muted').textContent = sortState.dir === 1 ? '↑' : '↓';

        const sorted = rows.slice().sort((rA, rB) => {
            const getVal = (r, key) => {
                const td = Array.from(r.cells).find(td => (td.dataset.label || '').toLowerCase().startsWith(key) || td.cellIndex === headerCells.findIndex(h => h.dataset.key === key));
                return td ? td.innerText.trim() : r.innerText.trim();
            };
            let a = getVal(rA, key);
            let b = getVal(rB, key);

            const dateRe = /^\d{4}-\d{2}-\d{2}$/;
            if (dateRe.test(a) && dateRe.test(b)) {
                a = new Date(a); b = new Date(b);
                return sortState.dir * (a - b);
            }

            return sortState.dir * compareText(String(a), String(b));
        });

        sorted.forEach(r => tbody.appendChild(r));
    });
});



