// This file contains the JavaScript code for the website, including the functionality for the "Toggle Dark Mode" button.

const toggleButton = document.getElementById('toggle-dark-mode');
const body = document.body;

toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});