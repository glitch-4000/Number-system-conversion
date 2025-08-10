function convertNumber() {
    const inputNumber = document.getElementById("inputNumber").value.trim();
    const inputSystem = document.getElementById("inputSystem").value;
    const outputSystem = document.getElementById("outputSystem").value;

    if (!inputNumber) {
        alert("Please enter a number.");
        return;
    }

    let numberInDecimal;

    switch (inputSystem) {
        case "binary":
            if (!/^[01]+$/.test(inputNumber)) {
                alert("Invalid binary input! Only 0s and 1s are allowed.");
                return;
            }
            numberInDecimal = parseInt(inputNumber, 2);
            break;
        case "decimal":
            if (isNaN(inputNumber)) {
                alert("Invalid decimal input!");
                return;
            }
            numberInDecimal = parseInt(inputNumber, 10);
            break;
        case "octal":
            if (!/^[0-7]+$/.test(inputNumber)) {
                alert("Invalid octal input! Only digits from 0 to 7 are allowed.");
                return;
            }
            numberInDecimal = parseInt(inputNumber, 8);
            break;
        case "hexadecimal":
            if (!/^[0-9A-Fa-f]+$/.test(inputNumber)) {
                alert("Invalid hexadecimal input!");
                return;
            }
            numberInDecimal = parseInt(inputNumber, 16);
            break;
        default:
            alert("Unknown input system selected.");
            return;
    }

    let result;
    switch (outputSystem) {
        case "binary":
            result = numberInDecimal.toString(2);
            break;
        case "decimal":
            result = numberInDecimal.toString(10);
            break;
        case "octal":
            result = numberInDecimal.toString(8);
            break;
        case "hexadecimal":
            result = numberInDecimal.toString(16).toUpperCase();
            break;
        default:
            alert("Unknown output system selected.");
            return;
    }

    document.getElementById("output").value = result;
}