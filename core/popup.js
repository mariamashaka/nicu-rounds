// Our own info window (instead of the browser alert)
const InfoPopup = {
    show(title, bodyHtml) {
        this.close();
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.id = 'infoPopup';
        overlay.innerHTML = `
            <div class="modal-content" role="dialog" aria-modal="true">
                <div class="modal-header"><h2 class="modal-title">${title}</h2></div>
                <div class="popup-body">${bodyHtml}</div>
                <button type="button" class="btn btn-primary popup-ok">OK</button>
            </div>`;
        overlay.addEventListener('click', e => {
            if (e.target === overlay || e.target.closest('.popup-ok')) this.close();
        });
        document.body.appendChild(overlay);
    },

    // List rows; the row with index `active` is highlighted
    list(items, active = -1) {
        return `<ul class="popup-list">${items.map((item, i) =>
            `<li${i === active ? ' class="active"' : ''}>${item}</li>`).join('')}</ul>`;
    },

    close() {
        document.getElementById('infoPopup')?.remove();
    }
};

window.InfoPopup = InfoPopup;
