import {somar,subtrair,multiplicar,dividir} from './matematica.js'

let num1=parseFloat(prompt('Digite o primeiro número'));
let num2=parseFloat(prompt('Digite o segundo número'));

let operacao=prompt('Escolha uma operação:\n\n' +
                '1 - Somar\n' +
                '2 - Subtrair\n' +
                '3 - Multiplicar\n' +
                '4 - Dividir');
let resultado;
switch (operacao){
    case "1":
        resultado=somar(num1,num2);
        break;
    case "2":
        resultado=subtrair(num1,num2);
        break;
    case "3":
        resultado=multiplicar(num1,num2);
        break;
    case "4":
        resultado=dividir(num1,num2);
        break;
    default:
        resultado='Operação inválida';
        break;
}
alert(`Resultado da operação escolhida ${resultado}`);