// ============ UTILITY FUNCTIONS ============

function openModal(modalId) {
    showToast('Modal functionality can be extended', 'info');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Export functions for global access
window.openModal = openModal;
window.closeModal = closeModal;
