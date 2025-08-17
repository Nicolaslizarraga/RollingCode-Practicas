// estacion del año
let mes = prompt("ingrese el mes del año");
let estacion;

switch(mes.toLowerCase()){
    case "diciembre":
    case "enero":
    case "febrero":
        estacion="verano";
        break;
    case "marzo":
    case "abril":
    case "mayo":
        estacion="otoño";
        break;
    case "junio":
    case "julio":
    case "agosto":
        estacion="invierno";
        break;
    case "septiembre":
    case "octubre":
    case "noviembre":
        estacion="primavera"
        break;
    default:
    alert ("el contenido ingresado no es valido");
}

document.writeln ("usted esta en: " + estacion);