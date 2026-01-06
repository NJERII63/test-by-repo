const colorButton = document . getElementById('colorButton');
const resetButton = document . getElementById('resetButton');
const colorText = document . getElementById('currentColor');

const colors = ['purple', 'brown', 'red', 'gray', 'pink', 'lightcoral'];
let currentIndex = 0;

colorButton.addEventListener('click', function() {
  document.body.style.backgroundColor = colors[currentIndex];
  colorText.textContent = `Current color: ${colors[currentIndex]}`;
  currentIndex = (currentIndex + 1) % colors.length;
});

resetButton.addEventListener('click', function() {
  document.body.style.backgroundColor = 'white';
  colorText.textContent = 'Current color: white';
  currentIndex = 0;
});

constantButton.addEventListener('click', function() {
  document.body.style.backgroundColor = 'violet';
  colorText.textContent = 'Current color: violet';
  currentIndex = 0;
});





