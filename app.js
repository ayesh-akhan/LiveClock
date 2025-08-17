// script.js (must be saved next to index.html)

// 1) Update clock every second (runs automatically)
function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString();
}
updateClock();               // show right away
setInterval(updateClock, 1000); // then update every 1s

// 2) React to button clicks (event-driven)
const btn = document.getElementById('btn');
btn.addEventListener('click', () => {
  alert('JavaScript ran this alert automatically!');
});