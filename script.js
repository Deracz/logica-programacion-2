function convertTemperature() {
    let celsius = document.getElementById("celsiusInput").value;

    if (isNaN(celsius) || celsius === "") {
        document.getElementById("result").innerHTML =
            "Por favor ingrese un número válido.";
        return;
    }

    celsius = parseFloat(celsius);

    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;

    document.getElementById("result").innerHTML = `
        <p>Kelvin: ${kelvin.toFixed(2)}</p>
        <p>Fahrenheit: ${fahrenheit.toFixed(2)}</p>
    `;

    console.log("Kelvin:", kelvin);
    console.log("Fahrenheit:", fahrenheit);
}