window.onload = function () {
    var uploadInput = document.getElementById("upload-input");
    var toolBar = document.getElementsByClassName("toolbar");
    var audio = null;
    uploadInput.onchange = function () {
        var file = uploadInput.files[0];
        var size = ((file.size / 1000) / 1000).toFixed(1);
        var filename = file.name;
        var title = document.getElementById('title');
        title.innerHTML = filename;

        var sizes = document.getElementById('size');
        sizes.innerHTML = "Size :" + size + "Mb";

        //show toolbar
        var playIcon = document.getElementById("play-icon");
        var muteIcon = document.getElementById("mute-icon");
        var loopIcon = document.getElementById("loop-icon");

        var url = URL.createObjectURL(file);
        var audio = document.createElement("audio");
        audio.src = url;
        audio.play();
        playIcon.className = "ri-pause-fill";


        //play
        var playBtn = document.getElementById('play-btn');

        playBtn.onclick = function () {

            if (audio.paused) {
                audio.play();
                playIcon.className = "ri-pause-fill"; // pause icon
            } else {
                audio.pause();
                playIcon.className = "ri-play-fill"; // play icon
            }
        };

        //mute
        var volumeBtn = document.getElementById('volume-btn');
        volumeBtn.onclick = function () {
            if (audio.muted) {
                audio.muted = false;
                muteIcon.className = "ri-volume-up-line";   // sound ON
            } else {
                audio.muted = true;
                muteIcon.className = "ri-volume-mute-line"; // sound OFF
            }
        };

        //loop
        var loopBtn = document.getElementById("loop-btn");


        loopBtn.onclick = function () {
            if (audio.loop) {
                audio.loop = false;
                loopIcon.style.color = "#fff"; // loop OFF
            } else {
                audio.loop = true;
                loopIcon.style.color = "#00ffcc"; // loop ON
            }
        };

        //forword
        var forwardBtn = document.getElementById("forword-btn");

        forwardBtn.onclick = function () {
            if (!audio.duration) return;

            audio.currentTime += 10;

            // prevent overflow
            if (audio.currentTime > audio.duration) {
                audio.currentTime = audio.duration;
            }
        };

        //backword

        var backwardBtn = document.getElementById("backward-btn");

        backwardBtn.onclick = function () {
            if (!audio.duration) return;

            audio.currentTime -= 10;

            // prevent negative time
            if (audio.currentTime < 0) {
                audio.currentTime = 0;
            }
        };

        //show full duration

        audio.onloadedmetadata = function () {
            var duration = audio.duration;
            var minute = Math.floor(duration / 60);
            var second = Math.floor(duration % 60);
            var fullduration = document.getElementById('full-duration');
            fullduration.innerHTML = minute + ":" + second;

        }

        //progreess
        audio.ontimeupdate = function () {
            var totalDuration = audio.duration;

            var currentDuration = document.getElementById('current-duration');
            var duration = audio.currentTime;

            var minute = Math.floor(duration / 60);
            var second = Math.floor(duration % 60);
            currentDuration.innerHTML = minute + ":" + second;

            var percentage = Math.floor((duration / totalDuration) * 100);
            var progressBar = document.getElementById('progress-bar');
            progressBar.style.width = percentage + '%';


        }

        //volume

        var volumeInput = document.getElementById('volume');
        volumeInput.onchange = function () {
            var value = volumeInput.value;
            audio.volume = value;
        }

        volumeBtn.onclick = function () {
            var slideBox = document.getElementById('volume-box');

            if (slideBox.style.display == "block") {
                slideBox.style.display = "none";
            }
            else {
                slideBox.style.display = "block";
            }
        };


    }


    //show message if audio not select
    for (var i = 0; i < toolBar.length; i++) {
        toolBar[i].onclick = function () {
            if (audio == null) {
                Swal.fire({
                    title: "Message",
                    text: "Please select audio file",
                    icon: "error"
                });
            }
        }
    }
}