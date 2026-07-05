function appendValue(value) {
    document.getElementById("result").value += value;
}

function clearDisplay() {
    document.getElementById("result").value = '';
}

function deleteLast() {
    document.getElementById("result").value = document.getElementById("result").value.slice(0, -1);
}

function calculate() {
    try {
        let res = eval(document.getElementById("result").value);
        document.getElementById("result").value = res;
    }
    catch (e) {
        document.getElementById("result").value = "Error";

    }
}