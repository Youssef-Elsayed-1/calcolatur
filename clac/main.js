const display_area = document.querySelector(".display-area");
const contener = document.querySelector(".contener");
function clear() {
    display_area.textContent = "";
}
 
function Delete() {
    let content = display_area.textContent;

    display_area.textContent = content.substring(0, content.length - 1);
}

function Add(value) {
    display_area.textContent += value;
}

function calc() {
    try {
        let calculation = display_area.textContent;

        display_area.textContent = math.evaluate(calculation);

    } catch {
        display_area.textContent = "Error";
    }
}

contener.addEventListener("click", function(e) {

    if (e.target.nodeName === "BUTTON") {

        let bottontext = e.target.textContent;

        if (bottontext === "C") {
            clear();

        } else if (bottontext === "=") {
            calc();

        } else if (bottontext === "DEL") {
            Delete();

        } else {
            Add(bottontext);
        }
    }
});