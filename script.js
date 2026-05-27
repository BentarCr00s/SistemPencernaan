document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.interactive-point');
    const closeBtns = document.querySelectorAll('.close-btn');

    // Open Modal
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const modal = document.getElementById(targetId);
            if (modal) {
                modal.classList.add('active');
            }
        });
    });

    // Close Modal via close button
    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalOverlay = e.target.closest('.modal-overlay');
            if (modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    });

    // Close Modal via clicking outside the content
    const overlays = document.querySelectorAll('.modal-overlay');
    overlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
});
