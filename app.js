// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

//Para agregar amigos
function agregarAmigo(){
    const input = document.getElementById("amigo");
    const nombre = input.value.trim(); //capturar valor y quitar espacios

    //validar que no este vacío
    if(nombre === ""){
        alert("Por favor, inserte un nombre.");
        return;
    }

    //agregar al array
    amigos.push(nombre);

    //actualizar lista en pantalla
    const lista = document.getElementById("listaAmigos");
    //lipiar lista antes de mostrar
    lista.innerHTML = ""; 

    for (let i = 0; i <amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }

    //limpiar campo de entrada
    input.value = "";
}

//función sortear un amigo
function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    //validar que haya amigos en la lista
    if (amigos.length === 0){
        alert("No hay amigos para sortear.");
        return;
    }

    //generar índice aleatorio
    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    //mostar resutado 
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${amigoSorteado}</strong>`;

}

