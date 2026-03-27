//variables

var addButton= document.querySelector('.add-btn');
var inputTask= document.querySelector('.input-task');
var taskContent= document.querySelector('.task-content');

//adding function

addButton.addEventListener('click', function(){
    var task= document.createElement('div');
    task.classList.add('task');

    var li= document.createElement('li');
    li.innerText = (inputTask.value);
    task.appendChild(li);

    var checkButton= document.createElement('button');
    checkButton.innerHTML= '<i class="fa-solid fa-check"></i>';
    checkButton.classList.add('check-btn');
    task.appendChild(checkButton);

    var deleteButton= document.createElement('button');
    deleteButton.innerHTML= '<i class="fa-solid fa-trash-can"></i>';
    deleteButton.classList.add('delete-btn');
    task.appendChild(deleteButton);

    checkButton.addEventListener('click', function(e){
        checkButton.closest('.task').querySelector('li').style.textDecoration = "line-through";
    })

    deleteButton.addEventListener('click', function(e){
        var target= e.target;
        target.closest('.task').remove();
    })

    if(inputTask.value === ""){
        alert("Enter Task");
    }else{
        taskContent.appendChild(task);
        inputTask.value = "";
    }
    //taskContent.appendChild(task);
})