window.onload = function () {
    var uploadInput = document.getElementById('upload-input');

    uploadInput.onchange = function () {
        var container = document.getElementById('container');

        var empty = document.getElementById('empty');
        empty.style.display = "none";

        var file = uploadInput.files ;
        
        for (var i = 0; i < file.length; i++) 
            {
            var file_data = file[i];


            var url = URL.createObjectURL(file_data);
            var button = document.createElement('button');
            button.className = "images"

            var img = document.createElement('img');
            img.src = url;

            //delete icon
            var action = document.createElement('div');
            action.className = 'action';
            var deleteIconButton = document.createElement("button");
            deleteIconButton.className = "icon-button";
            var deleteIcon = document.createElement("i");
            deleteIcon.className = "fa fa-trash";

            deleteIconButton.append(deleteIcon);

            //view icon
            var viewIconButton = document.createElement("button");
            viewIconButton.className = "icon-button";
            var viewIcon = document.createElement("i");
            viewIcon.className = "fa fa-eye";

            viewIconButton.append(viewIcon);


            action.append(deleteIconButton);
            action.append(viewIconButton);

            button.append(img);
            button.append(action);
            container.append(button);


            //delete an image
            deleteIconButton.onclick = function () {
                Swal.fire({
                    title: 'Are you sure?',
                    text: "This image will be deleted!",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes, delete it!'
                }).then((result) => {
                    if (result.isConfirmed) {
                        button.remove();

                        if (container.querySelectorAll('.images').length === 0) {
                            empty.style.display = "flex";
                        }

                        Swal.fire(
                            'Deleted!',
                            'Your image has been deleted.',
                            'success'
                        );
                    }
                });
            };


            //view image in large size

            viewIconButton.onclick = function () {
                Swal.fire({
                    imageUrl: url,
                    imageAlt: 'Gallery Image',
                    showCloseButton: true,
                    showConfirmButton: false,
                    background: '#000'
                });
            };
        }




    }
}