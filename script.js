function mostrarMensagem(){
    alert("O Agro movimenta a economia, produz alimentos e gera desenvolvimento para o Brasil!");
}

let contador = 0;
const numero = document.getElementById("numero");

const intervalo = setInterval(() => {
    contador += 5;
    numero.textContent = contador;

    if(contador >= 300){
        clearInterval(intervalo);
    }
}, 30);
