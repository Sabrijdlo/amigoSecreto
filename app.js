let amigos = []

const inputAmigo = document.getElementById('amigo');        
const listaAmigos = document.getElementById('listaAmigos');  
const resultado = document.getElementById('resultado'); 

function agregarAmigo() {
    const nombre = inputAmigo.value.trim();

    if (nombre === "") {
    alert("Por favor, escribe un nombre antes de agregarlo.");
    return;
    }
      amigos.push(nombre);

     
     inputAmigo.value = "";

    
      mostrarListaAmigos();
}

function mostrarListaAmigos() {
  
  listaAmigos.innerHTML = "";


  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li"); 
    li.textContent = amigos[i];             
    listaAmigos.appendChild(li);             
  }
}

function sortearAmigo() {

  if (amigos.length === 0) {
    alert("No hay amigos para sortear. Agrega al menos uno.");
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);

  const amigoSorteado = amigos[indiceAleatorio];

  resultado.innerHTML = `<li>🎉 El amigo sorteado es: <strong>${amigoSorteado}</strong></li>`;
}