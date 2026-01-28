const tableBody = document.querySelector('#productsTable')
const idInput = document.querySelector('#inputId')
const nameInput =  document.querySelector('#inputName')
const priceInput  = document.querySelector('#inputPrice')
const stockInput = document.querySelector('#inputStock')
const addButton = document.querySelector('#buttonAditioner')

addButton.addEventListener('click', ()=>{
    const nuevoProducto = {
        productName: nameInput.value,
        productPrice: priceInput.value,
        productStock: stockInput.value
    };

    // 2. Lo mostramos por consola para verificar
    console.log(nuevoProducto);
})
tableBody.innerHTML+=`
        <tr>
            <td>${idInput.value}</td>
            <td>${nameInput.value}</td>
            <td>${priceInput.value}</td>
            <td>${stockInput.value}</td>
        </tr>
    `

fetch('http://localhost:3000/products')
    .then(respuesta => { 
        return respuesta.json();
    }).then(productos =>{
        productos.forEach(element => {
            tableBody.innerHTML += `
                <tr>
                    <td>${element.id}</td>
                    <td>${element.productName}</td>
                    <td>${element.productPrice}</td>
                    <td>${element.productStock}</td>
                </tr>   
            `
        });
    })