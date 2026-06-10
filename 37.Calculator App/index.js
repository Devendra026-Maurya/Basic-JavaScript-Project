var result = document.getElementById("result");
var p = document.getElementById("msg");

function input(num) {

    result.value += num;

}

function calc() {
    var output = eval(result.value);
    result.value = output;
}
function cancel() {
    result.value = "";
}

function even() {
    var num = result.value;
    if (num % 2 == 0) {
        p.innerHTML = "Even Number";
        p.style.color = "green";
        result.value = "";
    }
    else {
        p.innerHTML = "This number is not Even Number";
        p.style.color = "red";
        result.value = "";
    }

}

function odd() {
    var num = result.value;
    if (num % 2 != 0) {
        p.innerHTML = "Odd Number";
        p.style.color = "green";
        result.value = "";
    }
    else {
        p.innerHTML = "This number is not Odd Number";
        p.style.color = "red";
        result.value = "";
    }

}