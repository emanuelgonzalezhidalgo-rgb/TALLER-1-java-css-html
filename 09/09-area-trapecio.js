const BaseMayor = document.getElementById("baseMayor");
const BaseMenor = document.getElementById("baseMenor");
const Altura = document.getElementById("altura");
const rResultado = document.getElementById("desarrollo");

function calcular() {
  // si falta algun valor no se calcula
    if (BaseMayor.value === "" || BaseMenor.value === "" || Altura.value === "") {
    rResultado.textContent = "escriba la base mayor y el base menor del trapecio";
    return;
}

  // lo que se escribe en un input es texto: Number() lo convierte a numero
    const bMayorNum = Number(BaseMayor.value);
    const bMenorNum = Number(BaseMenor.value);
    const alturaNum = Number(Altura.value);

 const areaTrapecio = ((bMenorNum + bMayorNum) / 2) * alturaNum;
    rResultado.innerHTML =
    "El area del trapecio es: <br><b>" + areaTrapecio + "</b><br>";
}

BaseMayor.addEventListener("input", calcular);
BaseMenor.addEventListener("input", calcular);
Altura.addEventListener("input", calcular);