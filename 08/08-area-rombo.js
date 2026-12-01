const DiagonalMayor = document.getElementById("dMay");
const DiagonalMenor = document.getElementById("dMen");
const rResultado = document.getElementById("desarrollo");

function calcular () {
    // si falta  algun valor no se calcula  
    if (DiagonalMayor.value === "" || DiagonalMenor.value === "" ){
        rResultado.textContent = "escriba las 2 diagonales de un rombo";
        return;
    }

    // lo que se escribe en un unput es texto: Number ()lo convierte a numero
    const dMayorNum = Number(DiagonalMayor.value);
    const dMenorNum = Number(DiagonalMenor.value);

const areaRombo = (dMayorNum * dMenorNum) / 2;
rResultado.innerHTML =
    "El area del rombo es: <br><b>" + areaRombo + "</b><br>";
}
DiagonalMayor.addEventListener("input", calcular);
DiagonalMenor.addEventListener("input", calcular);