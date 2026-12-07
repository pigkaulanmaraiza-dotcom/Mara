/**
 * greeting.js — Dynamic Time-of-Day Welcome Message
 * Loaded on index.html to personalize the landing greeting based on local time.
 */

document.addEventListener('DOMContentLoaded', () => {
  const greetingEl = document.getElementById('dynamicGreeting');
  if (!greetingEl) return;

  const hour = new Date().getHours();
  let greetingText = 'Welcome to my portfolio';

  if (hour >= 5 && hour < 12) {
    greetingText = 'Good Morning! Welcome to my portfolio';
  } else if (hour >= 12 && hour < 18) {
    greetingText = 'Good Afternoon! Welcome to my portfolio';
  } else {
    greetingText = 'Good Evening! Welcome to my portfolio';
  }

  greetingEl.textContent = greetingText;
});
