/**
 * Nepalgunj Skin Center — Patient Record Dashboard
 * Core Frontend Interactions & Transitions
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Premium Button Click Ripple Effect
  const cards = document.querySelectorAll('.dashboard-card');
  
  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      const btn = this.querySelector('.card-btn');
      if (!btn) return;

      // Get bounding box of the button
      const rect = btn.getBoundingClientRect();
      
      // Calculate click offset relative to the button
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Create a temporary ripple element
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      // Append and animate
      btn.appendChild(ripple);

      // Clean up after animation finishes
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // 3. Elegant Page Transition (Fade-Out on redirection)
  const pageContainer = document.getElementById('pageContainer');
  
  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Prevent immediate standard navigation to allow exit animation
      e.preventDefault();
      
      const targetUrl = this.getAttribute('href');
      if (!targetUrl) return;

      // Apply the transition animation class
      if (pageContainer) {
        pageContainer.classList.add('fade-out');
      }

      // Navigate after transition completes
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 380); // Matches the stylesheet --transition-slow timing
    });
  });
});
