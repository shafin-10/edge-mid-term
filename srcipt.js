
let counterValue = 0;
const counterElement = document.getElementById('live-counter');

setInterval(() => {
    counterValue++;
    counterElement.textContent = counterValue;
}, 1000); 



const contactForm = document.getElementById('contactForm');
const errorContainer = document.getElementById('errorMessages');

contactForm.addEventListener('submit', function(event) {

    event.preventDefault(); 
    

    errorContainer.innerHTML = '';
    let errors = [];

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = document.getElementById('age').value.trim();
    const message = document.getElementById('message').value.trim();


    if (name === '') {
        errors.push("Name cannot be empty.");
    }

    if (email === '' || !email.includes('@')) {
        errors.push("Please enter a valid email address containing '@'.");
    }

    if (age === '' || isNaN(age)) {
        errors.push("Age cannot be empty and must be a number.");
    }

    
    if (message === '') {
        errors.push("Message cannot be empty.");
    } else if (message.length > 1000) {
        errors.push("Message cannot exceed 1000 characters.");
        alert("Message cannot exceed 1000 characters.")
        
    }

    if (errors.length > 0) {
        errorContainer.innerHTML = errors.join('<br>');
    } else {
        alert("Form submitted successfully!");
        contactForm.reset();
        document.getElementById('charCount').innerText = "0/1000 characters";
    }
});


const messageField = document.getElementById('message');
const charCountDisplay = document.getElementById('charCount');

messageField.addEventListener('input', function() {
    const currentLength = messageField.value.length;
    charCountDisplay.textContent = `${currentLength}/1000 characters`;

    if (currentLength > 1000) {
        charCountDisplay.style.color = 'red';
        charCountDisplay.style.fontWeight = 'bold';
    } else {
        charCountDisplay.style.color = 'black';
        charCountDisplay.style.fontWeight = 'normal';
    }
});