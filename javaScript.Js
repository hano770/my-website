// Open the modal and set the content
function openModal(title, description) {
  const modal = document.getElementById("modal");
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-description").textContent = description;
  modal.style.display = "flex";
}

// Close the modal
function closeModal() {
  const modal = document.getElementById("modal");
  modal.style.display = "none"; // Use this method consistently
}

// Close the modal when clicking outside the modal content
document.getElementById("modal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("modal")) {
      closeModal();
  }
});

// Prevent modal from closing when interacting with the modal content
document.querySelector('.modal-content').addEventListener('click', (e) => {
  e.stopPropagation();
});

// Language Translation Functionality using Google Translate
document.addEventListener('DOMContentLoaded', function() {
  // Wait for Google Translate to load
  setTimeout(() => {
      const langButtons = document.querySelectorAll('.lang-option');
      
      langButtons.forEach(button => {
          button.addEventListener('click', function() {
              const targetLang = this.getAttribute('data-lang');  // Get language code from data-lang
              
              // Find the Google Translate dropdown and set the value
              const select = document.querySelector('.goog-te-combo');
              if (select) {
                  select.value = targetLang;
                  
                  // Trigger the change event to apply translation
                  const event = new Event('change');
                  select.dispatchEvent(event);
              } else {
                  console.error('Google Translate element not found. Ensure the page is loaded over HTTP/HTTPS.');
              }
          });
      });
  }, 1000);  // Delay to ensure Google Translate loads (adjust if needed)
});