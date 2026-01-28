const table = document.querySelector('productsTable')

table.addEventListener('click', )


fetch('http://localhost:3000/users')
    .then(respuesta => { 
        return respuesta.json();
    }).then(usuarios =>{
        console.log(usuarios)
    })