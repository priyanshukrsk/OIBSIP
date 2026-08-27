
const tempInput = document.getElementById('temperature');
const fromUnitSelect = document.getElementById('fromUnit');
const toUnitSelect = document.getElementById('toUnit');
const convertBtn = document.getElementById('convertBtn');
const resetBtn = document.getElementById('resetBtn');
const errorMessage = document.getElementById('errorMessage');
const resultText = document.getElementById('resultText');


function formatNumber(num) {
    if (Number.isInteger(num)) {
        return num.toString();
    }
    return parseFloat(num.toFixed(2)).toString();
}


function convertTemperature() {
    const rawVal = tempInput.value.trim();

    
    if (rawVal === '') {
        showError('Please enter a temperature value.');
        return;
    }

    
    const num = Number(rawVal);
    if (isNaN(num)) {
        showError('Invalid input! Please enter a valid number.');
        return;
    }

    const fromUnit = fromUnitSelect.value;
    const toUnit = toUnitSelect.value;

    
    if (fromUnit === 'celsius' && num < -273.15) {
        showError('Temperature cannot be below Absolute Zero (-273.15°C).');
        return;
    }
    if (fromUnit === 'fahrenheit' && num < -459.67) {
        showError('Temperature cannot be below Absolute Zero (-459.67°F).');
        return;
    }
    if (fromUnit === 'kelvin' && num < 0) {
        showError('Kelvin temperature cannot be negative (Absolute Zero is 0K).');
        return;
    }

    
    clearError();

    
    let celsius;
    if (fromUnit === 'celsius') {
        celsius = num;
    } else if (fromUnit === 'fahrenheit') {
        celsius = (num - 32) * (5 / 9);
    } else if (fromUnit === 'kelvin') {
        celsius = num - 273.15;
    }
    
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    
    if (toUnit === 'celsius') {
        resultText.textContent = `${formatNumber(celsius)} °C`;
    } else if (toUnit === 'fahrenheit') {
        resultText.textContent = `${formatNumber(fahrenheit)} °F`;
    } else if (toUnit === 'kelvin') {
        resultText.textContent = `${formatNumber(kelvin)} K`;
    } else if (toUnit === 'all') {
        resultText.innerHTML = `
            <div>${formatNumber(celsius)} °C</div>
            <div>${formatNumber(fahrenheit)} °F</div>
            <div>${formatNumber(kelvin)} K</div>
        `;
    }
}


function showError(msg) {
    errorMessage.textContent = msg;
    resultText.textContent = '--';
}

function clearError() {
    errorMessage.textContent = '';
}

function resetAll() {
    tempInput.value = '';
    fromUnitSelect.value = 'celsius';
    toUnitSelect.value = 'fahrenheit';
    clearError();
    resultText.textContent = '--';
    tempInput.focus();
}


convertBtn.addEventListener('click', convertTemperature);
resetBtn.addEventListener('click', resetAll);


tempInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        convertTemperature();
    }
});


tempInput.addEventListener('input', () => {
    if (errorMessage.textContent !== '') {
        clearError();
    }
});
