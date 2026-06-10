var model = document.getElementById("model");
var modelbody = document.getElementById("model-body");
var userdata = {};

function signup(event) {
    event.preventDefault();
    var form = document.forms.register;

    userdata.firstname = form.elements.firstname.value;
    userdata.lastname = form.elements.lastname.value;
    userdata.email = form.elements.email.value;
    userdata.password = form.elements.password.value;

    model.style.display = "flex";
    model.className = "animate__animated animate__fadeIn";
    modelbody.className = "animate__animated animate__zoomIn";

    document.getElementById("check-title").innerText = "Register Success!";
}

function signin(event) {
    event.preventDefault();
    var form = document.forms.login;

    if (
        form.elements.email.value === userdata.email &&
        form.elements.password.value === userdata.password
    ) {
        document.getElementById("check-title").innerText = "Login Success!";
    } else {
        document.getElementById("check-title").innerText = "Invalid Login!";
    }

    model.style.display = "flex";
    model.className = "animate__animated animate__fadeIn";
    modelbody.className = "animate__animated animate__zoomIn";

    console.log(userdata);
}

function modelclose() {
    modelbody.className = "animate__animated animate__zoomOut";
    model.className = "animate__animated animate__fadeOut";

    setTimeout(() => {
        model.style.display = "none";
    }, 500);
}

function flipCard() {
    document.getElementById("container").classList.toggle("flip");
}
