function speak(letter) {
    var audio = document.getElementById("audio");
    var speaker = document.getElementById("speaker");
    var image = document.getElementById("picture");
    var text = document.getElementById("result");
    if (letter == 'a') {
        audio.src = "./apple.mp3";
        image.style.display = "block";
        image.src = "./apple.jpg";
        text.style.display = 'block';
        text.innerHTML = "Apple";

    }
    else if (letter == 'b') {
        audio.src = "./ball.mp3";
        image.style.display = "block";
        image.src = "./ball.jpg";
        text.style.display = 'block';
        text.innerHTML = "Ball";
    }
    else if (letter == 'c') {
        audio.src = "./cat.mp3";
        image.style.display = "block";
        image.src = "./cat.jpg";
        text.style.display = 'block';
        text.innerHTML = "cat";

    }
    else if (letter == 'd') {
        audio.src = "./dog.mp3";
        image.style.display = "block";
        image.src = "./dog.jpg";
        text.style.display = 'block';
        text.innerHTML = "Dog";

    }
    else {
        alert("Not found");
    }

    speaker.style.color = "black";
    audio.play();

    setTimeout(function () {
        speaker.style.color = "#ddd";
    }, 1000);

}