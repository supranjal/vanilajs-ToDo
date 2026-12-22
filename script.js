const form = document.querySelector(".form")
const taskInput = document.querySelector("#taskinput")
const taskCounter = document.querySelector(".task-counter")
const taskFilter = document.querySelectorAll('[data-filter]')
const taskList = document.querySelector('.task-list')
const tasks = [] //array of objects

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
    taskInput.value = ''
    //  creating task row 
    const list = document.createElement('li')
    list.className = 'task-item'
    const span = document.createElement('span')
    span.className = 'task-text'
    span.textContent = input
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
    list.setAttribute("data-task-id",taskObj['id'])
    
    
}) //taking input and showing it in the dashboard part is done

taskList.addEventListener('change',(event) => {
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
    
    
})


