//calcular IMC

let peso = parseFloat(prompt("ingrese su peso"));
let altura = parseFloat(prompt("ingrese su altura"));
let imc = peso / (altura ** 2);
let resultado;

switch(true){
    case (imc<18.5):
        resultado=("bajo peso, su IMC es de: "+ imc);
        break;
    case (imc>=18.5 && imc<=24.99):
        resultado=("peso normal, su IMC es de: "+ imc);
        break;
    case (imc>25):
        resultado=("sobre peso, vaya al gimnacio, su IMC es de: "+ imc);
        break;
    default:
    alert ("revise los datos, recuerde no ingresar letras ni simbolos");
}

document.writeln (resultado);