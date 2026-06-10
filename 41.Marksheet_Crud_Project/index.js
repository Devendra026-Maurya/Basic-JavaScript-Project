window.onload = function () {

    window.jsPDF = window.jspdf.jsPDF;
    var doc = new window.jsPDF();

    //Adding subject field
    var addsubject = document.getElementById("add-subject");
    addsubject.onclick = function () {

        var div = document.createElement("div");
        div.id = "horizontal";

        var subject = document.createElement("input");
        subject.name = "subject";
        subject.placeholder = "subject Name";
        subject.type = "text";
        subject.className = "subjects";

        var fullmarks = document.createElement("input");
        fullmarks.name = "fullmarks";
        fullmarks.placeholder = "Full marks";
        fullmarks.type = "number";
        fullmarks.value = 100;
        fullmarks.className = "fullmarks";

        var obtainmarks = document.createElement("input");
        obtainmarks.name = "obtainmarks";
        obtainmarks.placeholder = "Obtain marks";
        obtainmarks.type = "number";
        obtainmarks.className = "obtained-mark";

        //delete row

        var deleteButton = document.createElement("button");
        deleteButton.innerHTML = "<i class='fa fa-trash'></i>";
        deleteButton.className = "delete-button"
        deleteButton.type = "button";



        //add input tag in div tag

        div.append(subject);
        div.append(fullmarks);
        div.append(obtainmarks);
        div.append(deleteButton);

        //add div tag to form
        var dynamicArea = document.getElementById("dynamic-area");
        dynamicArea.append(div);

        //create subject tr


        var subjectTr = document.createElement("tr");
        subjectTr.style.textAlign = "center";

        var subjectTd = document.createElement("td");
        subjectTd.colSpan = 3;


        var fullmarksTd = document.createElement("td");
        fullmarksTd.innerHTML = "100";

        var obtainMarkTd = document.createElement("td");
        obtainMarkTd.colSpan = 2;


        subjectTr.append(subjectTd);
        subjectTr.append(fullmarksTd);
        subjectTr.append(obtainMarkTd);


        var subjectBody = document.getElementById("subject-body");
        subjectBody.append(subjectTr);

        //create subject name fullmark obtainmark entry

        subject.oninput = function () {
            subjectTd.innerHTML = subject.value;
        }

        fullmarks.oninput = function () {
            fullmarksTd.innerHTML = fullmarks.value;
        }

        obtainmarks.oninput = function () {
            obtainMarkTd.innerHTML = obtainmarks.value;

            //calculate total marks
            var obm = document.getElementsByClassName("obtained-mark");
            var totalMarks = 0;
            for (var i = 0; i < obm.length; i++) {
                var num = Number(obm[i].value)
                totalMarks = totalMarks + num;

            }
            var totalId = document.getElementById('totals-marks');
            totalId.innerHTML = totalMarks;

            //calculate percentage

            var noofSubject = obm.length;
            var percentage = parseInt(totalMarks / noofSubject);

            var percentageId = document.getElementById('percentage-marks');
            percentageId.innerHTML = percentage + "%";


            // calculate grade based on percentage
            var grade = "";

            if (percentage >= 90) {
                grade = "A+";
            }
            else if (percentage >= 80) {
                grade = "A";
            }
            else if (percentage >= 70) {
                grade = "B+";
            }
            else if (percentage >= 60) {
                grade = "B";
            }
            else if (percentage >= 50) {
                grade = "C";
            }
            else if (percentage >= 40) {
                grade = "D";
            }
            else {
                grade = "Fail";
            }


            var gradeId = document.getElementById('grade-marks');
            gradeId.innerHTML = grade;

        }




        deleteButton.onclick = function () {
            div.remove();
            subjectTr.remove();

        }

        //create subject table


    }

    //preview and upload image
    var studentPic = document.getElementById("student-pic");
    studentPic.onchange = function () {
        var file = this.files[0];
        var url = URL.createObjectURL(file);
        var studentPicLogo = document.getElementById("student-pic-logo");
        studentPicLogo.src = url;
    }

    //upload school logo
    var schoolPicInput = document.getElementById("school-logo-input");
    schoolPicInput.onchange = function () {
        var file = this.files[0];
        var url = URL.createObjectURL(file);
        var schoolPicLogoInput = document.getElementById("school-pic-logo-input");
        schoolPicLogoInput.src = url;
    }

    //live school name
    var schoolNameInput = document.getElementById("school-name-input");
    schoolNameInput.oninput = function () {
        var value = this.value;
        var schoolName = document.getElementById("school-name");
        schoolName.innerHTML = value;
    }

    //live school tag
    var tagLineInput = document.getElementById("tagline-input");
    tagLineInput.oninput = function () {
        var tag = document.getElementById('tag');
        tag.innerHTML = this.value;
    }

    //candidte name candidate-name-input

    var candidateNameInput = document.getElementById("candidate-name-input");
    candidateNameInput.oninput = function () {
        var candidateName = document.getElementById('candidate-name');
        candidateName.innerHTML = this.value;
    }

    //father name father-name-input

    var fatherNameInput = document.getElementById("father-name-input");
    fatherNameInput.oninput = function () {
        var fatherName = document.getElementById('father-name');
        fatherName.innerHTML = this.value;
    }

    //dob input

    var dobInput = document.getElementById("dob-input");
    dobInput.oninput = function () {
        var dob = document.getElementById('dob');
        dob.innerHTML = this.value;
    }

    //gender input

    var genderInput = document.getElementById("gender-input");
    genderInput.oninput = function () {
        var gender = document.getElementById('gender');
        gender.innerHTML = this.value;
    }

    //class input

    var classInput = document.getElementById("class-input");
    classInput.oninput = function () {
        var classes = document.getElementById('class');
        classes.innerHTML = this.value;
    }

    //roll input

    var rollInput = document.getElementById("roll-input");
    rollInput.oninput = function () {
        var roll = document.getElementById('roll');
        roll.innerHTML = this.value;
    }

    //generate code image

    /*var generatePdf = document.getElementById('generate');
    generatePdf.onclick = function () {

    html2canvas(document.getElementById("preview"), {
        useCORS: true,
        allowTaint: true
    }).then(function (canvas) {

        canvas.toBlob(function (blob) {

            var url = URL.createObjectURL(blob);

            var a = document.createElement('a');
            a.href = url;
            a.download = "test.png";

            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);

            URL.revokeObjectURL(url); // cleanup
        });
    });
};*/

    //generate code pdf

    var findTextWidth = function (text, fontSize) {
        var textW = doc.getTextDimensions(text, {
            fontSize: fontSize
        }).w;
        return textW;

    }


    var form = document.getElementById('marksheet-form');
    form.onsubmit = function (e) {
        e.preventDefault();
        var elements = form.elements;
        var schoolLogos = elements.schoolLogo.files[0];
        var schoolLogoUrl = URL.createObjectURL(schoolLogos);


        var schoolName = elements.schoolName.value;
        var tagline = elements.tagline.value;

        /*var candidateImage = elements.candidateImage.files[0];
        var candidateImageUrl = URL.createObjectURL(candidateImage);*/

        var candidateNames = elements.candidateName.value;
        var fatherNames = elements.fatherName.value;

        var dob = elements.dob.value;
        var gender = elements.gender.value;
        var classes = elements.classes.value;
        var rolls = elements.roll.value;

        //gettinh subject values
        var subject = document.getElementsByClassName("subjects");
        var fullmarks = document.getElementsByClassName("fullmarks");
        var obtainedmarks = document.getElementsByClassName("obtained-mark");
        
        var subjectBody = [];
        for (var i = 0; i < subject.length; i++) {
            var sub = subject[i].value;
            var fullmark = fullmarks[i].value;
            var obtained = obtainedmarks[i].value;
            subjectBody.push([sub,
                fullmark,
                obtained]);

        }
        


        //setting school logo
        var pageWidth = doc.internal.pageSize.width;
        var imageWidth = 35;
        var imageHeight = 35;
        var center = (pageWidth - imageWidth) / 2;
        doc.addImage(schoolLogoUrl, 'JPG', center, 5, imageWidth, imageHeight);

        //setting school Name
        var texthead = schoolName;
        var textFontSize = 30
        var textWidth = findTextWidth(texthead, textFontSize);
        var textLeftMargin = (pageWidth - textWidth) / 2;
        doc.setFontSize(textFontSize);
        doc.text(texthead, textLeftMargin, 35);

        //setting tagline 
        var tagline = "A wap Institute subsidary Branches For Coding Education";
        var taglineSize = 17;
        var taglineWidth = findTextWidth(tagline, taglineSize);
        var tagLineLeftMargin = (pageWidth - taglineWidth) / 2;
        doc.setFontSize(taglineSize);
        doc.text(tagline, tagLineLeftMargin, 50);

        //setting student table
        doc.autoTable({
            margin: { top: 60 },
            body: [
                [{ content: 'Students Name', styles: { fontStyle: 'bold' } }, candidateNames,
                { content: 'Father Name', styles: { fontStyle: 'bold' } }, fatherNames],

                [{ content: 'DOB', styles: { fontStyle: 'bold' } }, dob,
                { content: 'Gender', styles: { fontStyle: 'bold' } }, gender],

                [{ content: 'class', styles: { fontStyle: 'bold' } }, classes,
                { content: 'Roll', styles: { fontStyle: 'bold' } }, rolls]]
        })

       
        doc.autoTable({
            headStyle:{fillColor:'dodgerblue',textColor:'white'},
            head :[['Subject','Fullmarks','Obtained Marks']],
            body: subjectBody

             
        })


         //setting subject grade
        var total=0;
        
        for(var i = 0; i<obtainedmarks.length;i++){
            total = total + Number(obtainedmarks[i].value);

        }
        var percent = (total/obtainedmarks.length).toFixed(2);

        var grades = "";

            if (percent >= 90) {
                grades = "A+";
            }
            else if (percent >= 80) {
                grades = "A";
            }
            else if (percent >= 70) {
                grades = "B+";
            }
            else if (percent >= 60) {
                grades = "B";
            }
            else if (percent >= 50) {
                grades = "C";
            }
            else if (percent >= 40) {
                grades = "D";
            }
            else {
                grades = "Fail";
            }


        doc.autoTable({
          
            head :[['Grade','Percentage','Total Marks']],
            body: [[grades,percent+'%',total]]

             
        })

        doc.save("marksheet.pdf");







    }

}
