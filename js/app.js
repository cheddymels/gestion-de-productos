// =======================
// ARRAY DE PRODUCTOS
// =======================

let productos = [];



// =======================
// AGREGAR PRODUCTO
// =======================

function agregarProducto(){

let nombre = document.getElementById("nombre").value;
let precio = document.getElementById("precio").value;

if(nombre === "" || precio === ""){
alert("Completa todos los campos");
return;
}

// crear objeto
let producto = {
nombre: nombre,
precio: precio
};

productos.push(producto);

mostrarProductos(productos);

// limpiar inputs
document.getElementById("nombre").value = "";
document.getElementById("precio").value = "";

}



// =======================
// MOSTRAR PRODUCTOS
// =======================

function mostrarProductos(lista){

let contenedor = document.getElementById("contenedor");

contenedor.innerHTML = "";

lista.forEach(producto => {

let div = document.createElement("div");

div.classList.add("card");

div.innerHTML = `
<h3>${producto.nombre}</h3>
<p>$${producto.precio}</p>
`;

contenedor.appendChild(div);

});

}



// =======================
// BUSCADOR
// =======================

document.getElementById("buscador").addEventListener("input", function(){

let texto = this.value.toLowerCase();

let filtrados = productos.filter(p =>
p.nombre.toLowerCase().includes(texto)
);

mostrarProductos(filtrados);

});