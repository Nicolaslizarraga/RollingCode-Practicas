// switch de idiomas

let idioma = prompt("ingrese el idioma deseado");
let saludo;

switch(idioma.toLowerCase()) {
    case "ingles":
        saludo="Hello";
        break;
    case "portugues":
        saludo="Olá";
        break;
    case "frances":
        saludo="Bonjour";
        break;
    case "italiano":
        saludo="Ciao";
        break;
    case "ruso":
        saludo="привет (Privet)";
        break;
    case "chino":
        saludo="你好 (Nǐ hǎo)";
        break;
    case "japones":
        saludo="こんにちは (Kon'nichiwa)";
        break;
    case "aleman":
        saludo="Hallo";
        break;
    case "español":
        saludo="Hola";
        break;
    default:
    alert ("el idioma ingresado no esta disponible");
}
    document.writeln ("hola, en el idioma elegido es: " + saludo);