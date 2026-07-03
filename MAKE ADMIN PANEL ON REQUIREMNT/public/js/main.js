// HTML loaded listener
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Image Upload Live Preview ---
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    const previewPlaceholder = document.getElementById('previewPlaceholder');

    if (imageInput && imagePreview) {
        imageInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                
                // Read complete callback
                reader.addEventListener('load', function() {
                    if (previewPlaceholder) previewPlaceholder.style.display = 'none';
                    imagePreview.setAttribute('src', this.result);
                    imagePreview.style.display = 'block';
                });
                
                reader.readAsDataURL(file);
            } else {
                imagePreview.style.display = 'none';
                if (previewPlaceholder) previewPlaceholder.style.display = 'block';
            }
        });
    }

    // --- 2. Custom CSS Delete Modal Logic ---
    const deleteModal = document.getElementById('deleteConfirmModal');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    
    // Select all buttons triggering delete
    const deleteTriggers = document.querySelectorAll('.delete-trigger-btn');

    if (deleteModal && confirmDeleteBtn) {
        // Open modal listener
        deleteTriggers.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                // Get delete action endpoint from data-delete-url
                const deleteUrl = this.getAttribute('data-delete-url');
                
                // Assign to confirmation button link
                confirmDeleteBtn.setAttribute('href', deleteUrl);
                
                // Open custom modal overlay by adding 'open' CSS class
                deleteModal.classList.add('open');
            });
        });

        // Close modal listener (on cancel button click)
        if (cancelDeleteBtn) {
            cancelDeleteBtn.addEventListener('click', () => {
                deleteModal.classList.remove('open');
            });
        }

        // Close modal listener (on clicking outside card / dark background)
        deleteModal.addEventListener('click', (e) => {
            if (e.target === deleteModal) {
                deleteModal.classList.remove('open');
            }
        });
    }

    // --- 3. Alert banners closing logic ---
    const alertCloseBtns = document.querySelectorAll('.alert-close');
    alertCloseBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const alertBox = this.closest('.custom-alert');
            if (alertBox) {
                alertBox.style.display = 'none';
            }
        });
    });
});
