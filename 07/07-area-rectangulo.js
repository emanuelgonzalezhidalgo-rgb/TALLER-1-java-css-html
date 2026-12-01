const Base = document.getElementById("Base");
const Altura = document.getElementById("Altura");
const rectanguloResultado = document.getElementById("desarrollo");

function calcular () {
    // si falta  algun valor no se calcula  
    if (Base.value === "" || Altura.value === "" ){
        rectanguloResultado.textContent = "escriba los 2 valores";
        return;
    }

    // lo que se escribe en un unput es texto: Number ()lo convierte a numero
    const base = Number(Base.value);
    const altura = Number(Altura.value);

const areaRectangulo = base * altura;
rectanguloResultado.innerHTML =
    "El area del rectangulo es: <br><b>" + areaRectangulo + "</b><br>";
}
Base.addEventListener("input", calcular);
Altura.addEventListener("input", calcular);