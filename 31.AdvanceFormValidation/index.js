function toggle() {
    var sidenav = document.getElementById("sidenav");
    var section = document.getElementById("section");
    var topnav = document.getElementById("topnav");
    var width = sidenav.style.width;

    if (width == '0px') {
        sidenav.style.width = '250px';
        sidenav.style.transition = '0.5s';

        topnav.style.left = "250px";
        topnav.style.width = "100%";
        topnav.style.transition = '0.5s';

        section.style.marginLeft = "250px";
        section.style.width = "100%";
        section.style.transition = '0.5s';

    }
    else {
        sidenav.style.width = '0px';
        sidenav.style.transition = '0.5s';

        topnav.style.left = "0px";
        topnav.style.width = "100%";
        topnav.style.transition = '0.5s';

        section.style.marginLeft = "0px";
        section.style.width = "100%";
        section.style.transition = '0.5s';



    }
}


function tab(activebtn, inActivebtn, activeId, inActiveId) {
    var active = document.getElementById(activeId);
    var inactive = document.getElementById(inActiveId);

    var activeButton = document.getElementById(activebtn);
    var inactiveButton = document.getElementById(inActivebtn);

    activeButton.style.backgroundColor = "darkorange";
    activeButton.style.color = "white";

    inactiveButton.style.backgroundColor = "white";
    inactiveButton.style.color = "black";


    active.style.display = "block";
    inactive.style.display = "none";
}


/*form validation*/


function register(event) {
    event.preventDefault();
    var user = {};
    var form = document.forms.registerForm;

    var fullname = form.elements.fullname;
    var email = form.elements.email;
    var password = form.elements.password;

    var fullnameMessage = document.getElementById('fullname-message');
    var emailMessage = document.getElementById('email-message');
    var passwordMessage = document.getElementById('password-message');

    if (fullname.value.trim().length == 0) {
        fullname.style.border = " 2px solid red";
        fullnameMessage.style.display = "block";
        fullnameMessage.innerHTML = "Fullname is required !";
        fullnameMessage.style.color = "red";

    }
    else if (email.value.trim().length == 0) {
        email.style.border = " 2px solid red";
        emailMessage.style.display = "block";
        emailMessage.innerHTML = "Email field is required !";
        emailMessage.style.color = "red";
    }
    else if (password.value.trim().length == 0) {
        password.style.border = " 2px solid red";
        passwordMessage.style.display = "block";
        passwordMessage.innerHTML = "Password field is required !";
        passwordMessage.style.color = "red";
    }
    else if (password.value.trim().length < 8) {
        password.style.border = " 2px solid red";
        passwordMessage.style.display = "block";
        passwordMessage.innerHTML = "minimum 8 characters password required !";
        passwordMessage.style.color = "red";

    }
    else {
        user.fullname = fullname.value.trim();
        user.email = email.value.trim();
        user.password = password.value.trim();
        Swal.fire({
            title: "Registration Successful",
            icon: "success"
        });
    }
}

function onInputValidation(input, messageId) {

    var message = document.getElementById(messageId);
    input.style.border = "1px solid #ccc";
    message.innerHTML = "";
    message.style.color = "inherit";
    message.style.display = "none";


}

function togglePassword(idOfInput, iconId) {
    var password = document.getElementById(idOfInput);
    var toggleIcon = document.getElementById(iconId);

    if (password.type == "password") {
        password.type = "text";
        toggleIcon.className = "fa fa-eye-slash";
    }
    else {
        password.type = "password";
        toggleIcon.className = "fa fa-eye ";

    }
}

function login(event) {
    event.preventDefault();
    var form = document.forms.loginForm;
    var user = {};
    var email = form.elements.email;
    var password = form.elements.password;

    var emailMessage = document.getElementById('login-email-message');
    var passwordMessage = document.getElementById('login-password-message');


    if (email.value.trim().length == 0) {
        email.style.border = " 2px solid red";
        emailMessage.style.display = "block";
        emailMessage.innerHTML = "Email field is required !";
        emailMessage.style.color = "red";
    }
    else if (password.value.trim().length == 0) {
        password.style.border = " 2px solid red";
        passwordMessage.style.display = "block";
        passwordMessage.innerHTML = "Password field is required !";
        passwordMessage.style.color = "red";
    }
    else if (password.value.trim().length < 8) {
        password.style.border = " 2px solid red";
        passwordMessage.style.display = "block";
        passwordMessage.innerHTML = "minimum 8 characters password required !";
        passwordMessage.style.color = "red";

    }
    else {
        user.email = email.value.trim();
        user.password = password.value.trim();
        Swal.fire({
            title: "Login Success",
            icon: "success"
        });
    }
}