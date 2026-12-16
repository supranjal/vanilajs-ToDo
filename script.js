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

    const list = document.createElement('li')
    list.className = 'task-item'
    const span = document.createElement('span')
    span.className = 'task-text'
    span.textContent = input
    const checkBox = document.createElement('input')
    checkBox.setAttribute("type","checkbox")
    list.append(checkBox)
    list.append(span)
    taskList.append(list)
    list.setAttribute("data-task-id",taskObj['id'])
    
}) //taking input and showing it in the dashboard part is done

taskList.addEventListener('change',(event) => {
    const list = event.target.closest('li')
    const id = list.getAttribute('data-task-id')
    const checkBoxStatus = event.target.checked
    const task = tasks.find((task)=> task.id === id)
    console.log(task.completed)
    if(task.completed != checkBoxStatus){
        task.completed = checkBoxStatus
        
    }
    console.log(task.completed)
})


