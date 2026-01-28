const emailInput =  document.querySelector('#emailInput')
const passwordInput = document.querySelector('#passwordInput')
const buttonLog = document.querySelector('#buttonLogin')
const formLog = document.querySelector('#loginForm')

formLog.addEventListener('submit', (e) =>{
    e.preventDefault();
    
    if(emailInput.value === 'juan@admin.com' && passwordInput.value === '1234')
    {
        window.location('admin.html')
    };
})