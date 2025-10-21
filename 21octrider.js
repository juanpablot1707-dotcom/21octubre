function fnSuma() {
    let numero1 = document.querySelector("#txtNum1").value;
    let numero2 = document.querySelector("#txtNum2").value;

    let resultado = parseInt(numero1) + parseInt(numero2);
    console.log(`La suma de los datos: ${numero1} + ${numero2} = ${resultado}`);
}

function fnResta() {
    let numero1 = document.querySelector("#txtNum1").value;
    let numero2 = document.querySelector("#txtNum2").value;

    let resultado = parseInt(numero1) - parseInt(numero2);
    console.log(`La resta de los datos: ${numero1} - ${numero2} = ${resultado}`);
}

function fnMultiplicacion() {
    let numero1 = document.querySelector("#txtNum1").value;
    let numero2 = document.querySelector("#txtNum2").value;

    let resultado = parseInt(numero1) * parseInt(numero2);
    console.log(`La multiplicación de los datos: ${numero1} × ${numero2} = ${resultado}`);
}

function fnDivisión() {
    let numero1 = document.querySelector("#txtNum1").value;
    let numero2 = document.querySelector("#txtNum2").value;

    let resultado = parseInt(numero1) - parseInt(numero2);
    console.log(`La división de los datos: ${numero1} - ${numero2} = ${resultado}`);
}