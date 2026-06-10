
window.onload = function () {
    var remember = document.getElementById("remember");
    var user = document.getElementById("username");
    var pass = document.getElementById("password");
    var loginForm = document.getElementById("login-form");


    remember.onchange = function () {

        var checked = remember.checked;
        if (checked == true) {
            localStorage.setItem("username", user.value)
            localStorage.setItem("password", pass.value)
        }
        else {
            localStorage.removeItem("username");
            localStorage.removeItem("password");
        }


    }
    //login
    loginForm.onsubmit = function (e) {
        e.preventDefault();

        if (user.value == "deva") {
            if (pass.value == '1234') {

                window.location.href = "./Page/Profile.html";
            }
            else {
                Swal.fire({
                    title: "Message",
                    text: "User Doesn't exits",
                    icon: "error"
                });
            }

        }
        else {
            Swal.fire({
                title: "Message",
                text: "User Doesn't exits",
                icon: "error"
            });

        }
    }


    var toggleBtn = document.getElementById('toggle-btn');
    var passIcon = document.getElementById('pass-icon');
    toggleBtn.onclick = function () {
        if (pass.type == "password") {
            pass.type = "text";
            passIcon.className = "fa fa-eye-slash";

        }
        else {
            pass.type = "password";
            passIcon.className = "fa fa-eye";

        }
    }


    //show user and pass
    var userData = localStorage.getItem("username");
    var passData = localStorage.getItem("password");
    if (userData != null) {
        username.value = userData;
        password.value = passData;
        remember.checked = true;
    }

}