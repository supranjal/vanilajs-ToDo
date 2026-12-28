const form = document.querySelector(".form")
const taskInput = document.querySelector("#taskinput")
const taskCounter = document.querySelector(".task-counter")
const taskFilter = document.querySelectorAll('[data-filter]')
const taskList = document.querySelector('.task-list')
let CurrentFilter = 'all'
let tasks ; //array of objects
if(localStorage.getItem('tasks') === null){
    tasks = []
}else{
    tasks = JSON.parse(localStorage.getItem('tasks'))
    tasks.forEach((task)=>{
        renderList(task)
    })
    
}
taskCounter.textContent = tasks.length + " Tasks"

function renderList(task){
    //  creating task row 
    const list = document.createElement('li')
    list.className = 'task-item'
    const span = document.createElement('span')
    span.className = 'task-text'
    span.textContent = task.text
    const checkBox = document.createElement('input')
    checkBox.setAttribute("type","checkbox")
    // adding delete button
    const taskAction = document.createElement('div')
    const delBtn = document.createElement('button')
    taskAction.className = 'task-actions'
    delBtn.className = 'delete'
    delBtn.textContent = 'Delete'
    list.append(checkBox)
    list.append(span)
    list.append(taskAction)
    taskAction.append(delBtn)
    taskList.append(list)
    list.setAttribute("data-task-id",task['id'])
    checkBox.checked = task.completed
    if(CurrentFilter == 'done') list.hidden = true;
    if (task.completed) {
        list.classList.add('completed')
    }

}

form.addEventListener('submit',(event) => {
    event.preventDefault()
    
    const input = taskInput.value.trim()
    if( input.length === 0){
        console.log("empty input")
        return
    }

     const taskObj = {
        'id' : crypto.randomUUID(),
        'text' : input,
        'completed' : false,
    }
    
    tasks.push(taskObj)
    taskCounter.textContent = tasks.length + ' Tasks'
    localStorage.tasks = JSON.stringify(tasks)
    taskInput.value = ''
    renderList(taskObj)
    
    
    
}) //taking input and showing it in the dashboard part is done

taskList.addEventListener('change',(event) => { //for the task complete status
    const list = event.target.closest('li')
    const id = list.getAttribute('data-task-id')
    const task = tasks.find((task)=> task.id === id)
    
    if(event.target.checked == false){
        task.completed = false
        list.classList.toggle('completed')
    }
    else{
        task.completed = true
        list.classList.toggle('completed')
        
    }
      localStorage.tasks = JSON.stringify(tasks)
    const filter = CurrentFilter;
    switch(filter){
        case 'active' :
            if(event.target.checked == true){

                list.hidden = true;
            }
            break;
        case 'done':
            if(event.target.checked == false){

                list.hidden = true;
            }
            break;
            default:break;
    }

    
    
})
taskList.addEventListener('click',(event) => {
    if(event.target.matches('button.delete')){
        const list = event.target.closest('li')
        const id = list.getAttribute('data-task-id')
        const ind = tasks.findIndex((task) => task.id == id)
        tasks.splice(ind,1)
        localStorage.tasks = JSON.stringify(tasks)
        taskCounter.textContent = tasks.length + " Tasks"
        list.remove()
    }
})

taskFilter.forEach((btn) => {
    btn.addEventListener('click',(event) => {
        //highlighting the active button
        btn.classList.add('active')
        const filter = btn.getAttribute('data-filter')
        CurrentFilter = filter
        taskFilter.forEach((btn)=>{
            if (btn.getAttribute('data-filter')!=filter)
                btn.classList.remove('active')
        })
        // hiding and unhding task items from task list
        const list = taskList.querySelectorAll('.task-item')
        list.forEach((item) => {
            const id = item.getAttribute('data-task-id')
            const task = tasks.find((task)=> task.id === id)
            // console.log(filter,task.completed)
            switch(filter){
                case 'all' :
                    item.hidden = false

                    break;
                case 'active' :
                    if(task.completed == false){
                        item.hidden = false
                    }else 
                    {
                        item.hidden = true
                    }
                    break;
                case 'done' :
                    if(task.completed == false){
                        item.hidden = true
                    }else {
                        item.hidden = false
                    }
            }
            console.log(item.hidden)
        })
    })
})
