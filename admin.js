const table = document.querySelector('#productsTable')
const nameInput =  document.querySelector('#')
const priceInput  = document.querySelector('#')


fetch('http://localhost:3000/products')
    .then(respuesta => { 
        return respuesta.json();
    }).then(productos =>{
        productos.forEach(element => {
            table.innerHTML += `
                <tr>
                    <td>${element.id}</td>
                    <td>${element.productName}</td>
                    <td>${element.productPrice}</td>
                    <td>${element.productStock}</td>
                </tr>   
            `
        });
    })