/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
let conversionArray = [
    {
        unit: "meter",
        conversionFactor: 3.281,
        resultId: "length-result"
    },
    {
        unit: "liter",
        conversionFactor: 0.264,
        resultId: "volume-result"
    },
    {
        unit: "kilogram",
        conversionFactor: 2.204,
        resultId: "mass-result"
    }
]

const inputValue = document.getElementById("input-value");
const convertBtn = document.getElementById("convert-btn");
const lengthResult = document.getElementById("length-result");
const volumeResult = document.getElementById("volume-result");
const massResult = document.getElementById("mass-result");

convertBtn.addEventListener("click", function () {
    let value = parseFloat(inputValue.value);

    if (isNaN(value)) {
        alert("Please enter a valid number.");
        return;
    } else if (value < 0) {
        alert("Please enter a non-negative number.");
        return;
    } else if (value === 0) {
        alert("Please enter a number greater than zero.");
        return;
    } else if (value > 1000000) {
        alert("Please enter a number less than or equal to 1,000,000.");
        return;
    } else if (value % 1 !== 0) {
        alert("Please enter a whole number.");
        return;
    }

    // Clear old results before updating
    lengthResult.textContent = "";
    volumeResult.textContent = "";
    massResult.textContent = "";

    conversionArray.forEach(conversion => {
        const imperialResult = (value * conversion.conversionFactor).toFixed(3);
        const metricResult = (value * (1/conversion.conversionFactor)).toFixed(3);
        const imperialUnit =
            conversion.unit === "meter"
                ? "feet"
                : conversion.unit === "liter"
                ? "gallons"
                : conversion.unit === "kilogram"
                ? "pounds"
                : "";

        const output = `${value} ${conversion.unit}s = ${imperialResult} ${imperialUnit} | ${value} ${imperialUnit} = 
            ${metricResult} ${conversion.unit}s`;

        document.getElementById(conversion.resultId).textContent = output;
    });
});



