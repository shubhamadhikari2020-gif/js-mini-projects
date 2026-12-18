// Grab DOM elements
const inputEl = document.getElementById("input-el");
const convertBtn = document.getElementById("convert-btn");
const lengthEl = document.getElementById("length-el");
const volumeEl = document.getElementById("volume-el");
const massEl = document.getElementById("mass-el");

// Conversion constants
const METER_TO_FEET = 3.281;
const LITER_TO_GALLON = 0.264;
const KILO_TO_POUND = 2.204;

// Helper to round to 3 decimal places
function formatNum(num) {
    return num.toFixed(3);
}

function renderConversions() {
    const value = Number(inputEl.value);

    // Guard against empty or invalid input
    if (isNaN(value)) return;

    // Length
    const metersToFeet = formatNum(value * METER_TO_FEET);
    const feetToMeters = formatNum(value / METER_TO_FEET);
    lengthEl.textContent = `${value} meters = ${metersToFeet} feet | ${value} feet = ${feetToMeters} meters`;

    // Volume
    const litersToGallons = formatNum(value * LITER_TO_GALLON);
    const gallonsToLiters = formatNum(value / LITER_TO_GALLON);
    volumeEl.textContent = `${value} liters = ${litersToGallons} gallons | ${value} gallons = ${gallonsToLiters} liters`;

    // Mass
    const kilosToPounds = formatNum(value * KILO_TO_POUND);
    const poundsToKilos = formatNum(value / KILO_TO_POUND);
    massEl.textContent = `${value} kilos = ${kilosToPounds} pounds | ${value} pounds = ${poundsToKilos} kilos`;
}

// Run conversions when clicking the Convert button
convertBtn.addEventListener("click", renderConversions);