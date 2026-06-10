function animator(classvalue) {

    var title = document.getElementById("title");
    title.className = classvalue;

}

function darkmode() {
    var section = document.getElementById("section");
    var sidenav = document.getElementById("sidenav");
    var title = document.getElementById("title");
    var desc = document.getElementById("desc");
    var button = document.getElementsByTagName("button");

    if (section.style.background == "rgb(17, 17, 17)") {
        title.style.color = "rgb(21, 21, 98)";
        desc.style.color = "orange";
        section.style.background = "bisque";
        sidenav.style.background = "burlywood";
        sidenav.style.color = "black";
         for(var i =0; i<button.length;i++){
            button[i].style.color = "black";
        }
         
    }
    else {
        title.style.color = "darkblue";
        desc.style.color = "white";
        section.style.background = "#111111";
        sidenav.style.background = "#15151D";
        sidenav.style.color = "white";

        for(var i =0; i<button.length;i++){
            button[i].style.color = "white";
        }
        
    }
}
