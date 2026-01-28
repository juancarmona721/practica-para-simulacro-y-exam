const emailInput =  document.querySelector('#emailInput')
const passwordInput = document.querySelector('#passwordInput')
const buttonLog = document.querySelector('#buttonLogin')
const formLog = document.querySelector('#loginForm')

formLog.addEventListener('submit', (e) =>{
    e.preventDefault();
    
    if(emailInput.value === 'juan@admin.com' && passwordInput.value === '1234'){
        Swal.fire({
        position: "top-end",
        icon: "success",
        title: "iniciaste sesion correctamente",
        showConfirmButton: false,
        timer: 1500
        }).then(() =>{
            window.location.href = 'admin.html'
        })

    }
    else{
        Swal.fire({
        position: "top-end",
        icon: "error",
        title: "email o contrasena incorrectas",
        showConfirmButton: false,
        timer: 1500
        });
    }
})