const toggleButton = 
document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    toggleButton.textContent = 'Включить светлую тему';
}

toggleButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        toggleButton.textContent = 'Включить светлую тему';
        localStorage.setItem('theme', 'dark');
    } else {
        toggleButton.textContent = 'Включить темную тему';
        localStorage.setItem('theme', 'light');
    }
});

const contactForm = document.getElementById('contact-form');
const userNameInput = document.getElementById('name');
const userMessageInput = document.getElementById('message');
contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const userName = userNameInput.value.trim();
    const message = userMessageInput.value.trim();
    if (message.length < 5) {
        alert('Сообщение должно содержать не менее 5 символов.');
        return;
    }
   alert(`Спасибо! ${userName} Ваше сообщение отправлено.`);
   contactForm.reset(); // Здесь можно добавить логику для отправки формы
});

const messageArea =
document.getElementById('message');
const counterDisplay = 
document.getElementById('char-counter');
const maxChars = 200;
messageArea.addEventListener('input', function() {
    const currentLength = messageArea.value.length;
    const charsLeft = maxChars - currentLength;
    counterDisplay.textContent = `Осталось символов:
    ${charsLeft}`;
    if (charsLeft <= 20) {
        counterDisplay.style.color = '#e74c3c';
    } else {
        counterDisplay.style.color = '#7f8c8d';
    }
    if (currentLength > maxChars) {
        messageArea.value.substring(0, maxChars);
        counterDisplay.textContent = `Осталось символов: 0`
    }
});