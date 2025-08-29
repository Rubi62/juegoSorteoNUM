let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
/* PARA COMPROBAR VEZ Y VECES DEL NUMERO DE INTENTOS COLOCO AQUI: 
console.log(numeroSecreto);

Y BORRO: fila 38
 console.log(intentos);
*/
/* ELIMINO ESTO PORQUE YA CREE UNA SOLA FUNCION EN LINEA 17.
let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número del 1 al 10';
*/


function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento () {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    /* USAREMOS EL SIGUIENTE CODIGO PARA HACER TRAMPA Y VER CUAL ES EL NUMERO SECRETO:
    console.log(numeroSecreto);

    *ESTE CODIGO LO PUEDO USAR PARA HACER PRUEBAS, PERO DEBE SER ELIMINADO 
    */ 
/* ELIMINAMOS: 
    console.log(type of(numeroDeUsuario));
    console.log(numeroSecreto);
    console.log(type of(numeroSecreto));
    console.log(numeroDeUsuario);

    LO SUSTITUIMOS POR: 
 */

    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos ===1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    
    }
    return; 
}

function limpiarCaja (){
    document.querySelector('#valorUsuario').value=' ';
    
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    }else{

       if (listaNumerosSorteados.includes(numeroGenerado)){
           return generarNumeroSecreto();
       }else{
           listaNumerosSorteados.push(numeroGenerado);
           return numeroGenerado;
       }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', ` Indica un número del 1 al ${numeroMaximo}` );
    numeroSecreto=generarNumeroSecreto();
    intentos=1;
}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalos de números
               // mensajesIniciales();    LO CAMBIO A LA FUNCION NUEVA: function condicionesIniciales
    //generar el número aleatorio
               // numeroSecreto=generarNumeroSecreto();       LO CAMBIO A LA FUNCION NUEVA: function condicionesIniciales
    //deshabilitar el boton de nuevo juego 
               //intentos=1;              LO CAMBIO A LA FUNCION NUEVA: function condicionesIniciales
    //inicializar el número de intentos
    condicionesIniciales();
     //deshabilitar el boton de nuevo juego 
     document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();

  /* ELIMINO ESTE CODIFO, PORQUE YA CREE UNA VARIABLE QUE SUSTITUYE AMBAS LINEAS
   let numeroSecreto = Math.floor(Math.random()*10)+1;
   return numeroSecreto;
   */

