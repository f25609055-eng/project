function showSection(sectionId) {
    document.querySelectorAll("section").forEach(sec =>
        sec.classList.add("hidden")
    );

    document.getElementById(sectionId).classList.remove("hidden");
}


function convert() {
    let val = convInput.value;
    let type = convType.value;
    let out = "";

    if (type === "b2d") out = parseInt(val, 2);
    if (type === "d2b") out = Number(val).toString(2);
    if (type === "b2h") out = parseInt(val, 2).toString(16).toUpperCase();
    if (type === "b2o") out = parseInt(val, 2).toString(8);

    convOutput.innerText = "Result: " + out;
}

function calculate() {
    const base = Number(document.getElementById("numSystem").value);
    const a = document.getElementById("num1").value;
    const b = document.getElementById("num2").value;
    const operator = document.getElementById("op").value;

    const x = parseInt(a, base);
    const y = parseInt(b, base);

    if (isNaN(x) || isNaN(y)) {
        arithOutput.innerText = "Invalid number for selected number system.";
        return;
    }

    let result;
    if (operator === "+") result = x + y;
    if (operator === "-") result = x - y;
    if (operator === "*") result = x * y;
    if (operator === "/") result = Math.floor(x / y);

    arithOutput.innerText =
        "Result: " + result.toString(base).toUpperCase();
}


function logicGate() {
    let A = Number(a.value);
    let B = Number(b.value);
    let r;

    if (gate.value === "AND") r = A & B;
    if (gate.value === "OR") r = A | B;
    if (gate.value === "XOR") r = A ^ B;
    if (gate.value === "NOT") r = A === 0 ? 1 : 0;

    logicOutput.innerText = "Output: " + r;
}

function cipher() {
    let res = "";
    let shift = mode.value === "enc" ? key.value : -key.value;

    for (let c of text.value) {
        if (/[a-z]/i.test(c)) {
            let base = c <= "Z" ? 65 : 97;
            res += String.fromCharCode(
                (c.charCodeAt(0) - base + Number(shift) + 26) % 26 + base
            );
        } else res += c;
    }

    cryptoOutput.innerText = "Output: " + res;
}

function explain(topic) {
    const info = {
        conversion: "Conversions change numbers between binary, decimal, hexadecimal, and octal.",
        arithmetic: "Arithmetic operations are mathematical calculations done by computers.",
        logic: "Logic gates process binary inputs and are building blocks of digital circuits.",
        crypto: "Encryption secures data by transforming it using a key."
    };
    alert(info[topic]);
}
