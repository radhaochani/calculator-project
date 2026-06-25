let display = document.getElementById("display");
let history = document.getElementById("history");

function appendValue(value)
{
    display.value += value;
}

function clearDisplay()
{
    display.value = "";
}

function backspace()
{
    display.value = display.value.slice(0,-1);
}

function percentage()
{
    display.value = display.value / 100;
}

function calculate()
{
    try
    {
        let expression = display.value;
        let result = eval(expression);

        history.innerHTML += `
        <p>${expression} = ${result}</p>
        <hr>
        `;

        display.value = result;
    }
    catch
    {
        display.value = "Error";
    }
}

function clearHistory()
{
    history.innerHTML = "";
}

function toggleTheme()
{
    document.body.classList.toggle("light-mode");

    let themeButton = document.getElementById("theme-btn");

    if(document.body.classList.contains("light-mode"))
    {
        themeButton.innerHTML = "☀️";
    }
    else
    {
        themeButton.innerHTML = "🌙";
    }
}