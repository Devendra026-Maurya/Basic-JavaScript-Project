

window.onload = function () {
    var addBtn = document.getElementById("add-btn");
    addBtn.onclick = function () {
        Swal.fire({
            title: 'New Student',
            showConfirmButton: false,
            html: `
            <form id="student-form">
                <div id="form-group">
                    <label>Student Name</label>
                    <input type="text" id="student-name" name="student-name" placeholder="Deva" required>
                </div>

                <div id="form-group">
                    <label>Class</label>
                    <input type="number" id="student-class" name="student-class" placeholder="4" required>
                </div>

                <div id="form-group">
                    <label>Roll</label>
                    <input type="number" id="student-roll" name="student-roll" placeholder="2" required>
                </div>
                <button id="submit-btn">Submit</button>
            </form>
            `
        });

        //add-student
        var studentForm = document.getElementById("student-form");
        studentForm.onsubmit = function (e) {
            e.preventDefault();
            var name = document.getElementById('student-name');
            var Classes = document.getElementById('student-class');
            var roll = document.getElementById('student-roll');

            var student = {
                name: name.value,
                StudentClass: Classes.value,
                roll: roll.value
            }
            var data = localStorage.getItem("student");
            if (data == null) {
                localStorage.setItem("student", JSON.stringify([student]));
                Swal.fire({
                    icon: 'success',
                    title: 'New Data Added !',
                }).then(function () {
                    window.location = location.href;
                })
            }
            else {
                var olddata = JSON.parse(data);
                olddata.push(student);
                var alldata = JSON.stringify(olddata);
                localStorage.setItem("student", alldata);
                Swal.fire({
                    icon: 'success',
                    title: 'New Data Added !',
                }).then(function () {
                    window.location = location.href;
                })
            }

        }
    }

    //show students

    var students = localStorage.getItem("student");
    if (students != null) {
        var original = JSON.parse(students);
        for (var i = 0; i < original.length; i++) {


            var tr = document.createElement("tr");
            var snTd = document.createElement("td");
            snTd.innerHTML = (i + 1);
            var nameTd = document.createElement("td");
            nameTd.innerHTML = (original[i].name);

            var classTd = document.createElement("td");
            classTd.innerHTML = (original[i].StudentClass);

            var rollTd = document.createElement("td");
            rollTd.innerHTML = (original[i].roll);


            var actionTd = document.createElement("td");
            var actiondiv = document.createElement("div");

            var editbtn = document.createElement("button");
            editbtn.id = "edit-btn";
            editbtn.value = i;
            editbtn.innerHTML = '<i class="ri-image-edit-line"></i>'

            var deletebtn = document.createElement("button");
            deletebtn.id = "delete-btn";
            deletebtn.value = i;
            deletebtn.innerHTML = '<i class="ri-delete-bin-7-line"></i>'

            actiondiv.append(editbtn);
            actiondiv.append(deletebtn);
            actionTd.append(actiondiv);



            tr.append(snTd);
            tr.append(nameTd);
            tr.append(classTd);
            tr.append(rollTd);
            tr.append(actionTd);

            var studentTable = document.getElementById("student-table");
            studentTable.append(tr);

            //delete


            deletebtn.onclick = function () {
                var index = this.value;
                var temp = JSON.parse(localStorage.getItem("student"));
                temp.splice(index, 1);
                localStorage.setItem("student", JSON.stringify(temp));
                location.reload();
            };


            //edit



            editbtn.onclick = function () {
                var index = this.value;
                var data = JSON.parse(localStorage.getItem("student"));

                Swal.fire({
                    title: 'Edit Student',
                    showConfirmButton: false,
                    html: `
        <form id="edit-form">
            <div id="form-group">
                <label>Student Name</label>
                <input type="text" id="edit-name" value="${data[index].name}" required>
            </div>

            <div id="form-group">
                <label>Class</label>
                <input type="number" id="edit-class" value="${data[index].StudentClass}" required>
            </div>

            <div id="form-group">
                <label>Roll</label>
                <input type="number" id="edit-roll" value="${data[index].roll}" required>
            </div>

            <button id="update-btn">Update</button>
        </form>
        `
                });

                var editForm = document.getElementById("edit-form");
                editForm.onsubmit = function (e) {
                    e.preventDefault();

                    data[index].name = document.getElementById("edit-name").value;
                    data[index].StudentClass = document.getElementById("edit-class").value;
                    data[index].roll = document.getElementById("edit-roll").value;

                    localStorage.setItem("student", JSON.stringify(data));

                    Swal.fire({
                        icon: 'success',
                        title: 'Data Updated!',
                    }).then(function () {
                        location.reload();
                    });
                };
            };




        }
    }











}