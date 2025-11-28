let carta1 = null;
let carta2 = null;
let resultado1;
let resultado2;
let cartasdestapadas = 0;
let movimientos;
let aciertos = 0;
let temporizador;
let intervalo;


let resultadoMovimientos = document.getElementById("movimientos");
let resultadoAcierto = document.getElementById("aciertos");
let resultadoTiempoRestante = document.getElementById("tiempoRestante");


function cambiarDificultad() {
    let nivel = document.getElementById("dificultad").value;

    if (nivel === "facil") {
        temporizador = 60;  
        movimientos = 20;   
    } else if (nivel === "medio") {
        temporizador = 40;  
        movimientos = 15;    
    } else if (nivel === "dificil") {
        temporizador = 25;  
        movimientos = 10;    
    }

  
    aciertos = 0;
    cartasdestapadas = 0;
    resultadoAcierto.innerHTML = `Aciertos: ${aciertos}`;
    resultadoMovimientos.innerHTML = `Movimientos: ${movimientos}`;
    resultadoTiempoRestante.innerHTML = `Tiempo: ${temporizador}`;

    iniciarTiempo();
}


function iniciarTiempo() {
    clearInterval(intervalo);
    intervalo = setInterval(() => {
        temporizador--;
        resultadoTiempoRestante.innerHTML = `Tiempo: ${temporizador}`;
        if (temporizador == 0) {
            clearInterval(intervalo);
            alert("El tiempo se agotó");
            location.reload(); 
        }
    }, 1000);
}


let numeros = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
numeros = numeros.sort(() => { return Math.random() - 0.5 });
console.log(numeros);


function destapar(id) {
    cartasdestapadas++;

    if (cartasdestapadas == 1) {
        carta1 = document.getElementById(id);
        resultado1 = numeros[id];
        carta1.innerHTML = resultado1;
        carta1.disabled = true;
    } else if (cartasdestapadas == 2) {
        carta2 = document.getElementById(id);
        resultado2 = numeros[id];
        carta2.innerHTML = resultado2;
        carta2.disabled = true;

        if (resultado1 == resultado2) {
            aciertos++;
            resultadoAcierto.innerHTML = `Aciertos: ${aciertos}`;
            cartasdestapadas = 0;

            if (aciertos == 8) {
                clearInterval(intervalo);
                alert("GANASTE");
                location.reload(); 
            }
        } else {
            setTimeout(() => {
                carta1.innerHTML = "";
                carta2.innerHTML = "";
                carta1.disabled = false;
                carta2.disabled = false;
                cartasdestapadas = 0;
            }, 500);

            movimientos--;
            resultadoMovimientos.innerHTML = `Movimientos: ${movimientos}`;
            if (movimientos == 0) {
                clearInterval(intervalo);
                alert("Te quedaste sin movimientos");
                location.reload(); 
            }
        }
    }
}