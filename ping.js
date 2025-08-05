const notifyBtn = document.getElementById('notify-btn');
const emailInput = document.getElementById('email-input');
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


notifyBtn.addEventListener('click', function() {
    const email = emailInput.value.trim();
    const divContainer = document.getElementById('div-container');
    const p = document.createElement('p');
    divContainer.innerHTML = '';
    if(validEmail.test(email)){
        
        p.classList.add('text-green-500', 'text-sm', 'mt-2');
        
        p.textContent = 'thank you for subscribing!';
    }
    else{
        p.classList.add('text-red-500');
        p.textContent = ' Error: Please enter a valid email address.';
    }
    divContainer.appendChild(p)
}) 