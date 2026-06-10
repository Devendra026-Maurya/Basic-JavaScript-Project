function correct(id) {
        document.getElementById(id).innerHTML = "Correct Answer!";
        document.getElementById(id).style.color = "green";
    }

    function wrong(id) {
        document.getElementById(id).innerHTML = "Wrong Answer!";
        document.getElementById(id).style.color = "red";
    }