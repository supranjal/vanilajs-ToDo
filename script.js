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
    list.append(span)
    taskList.append(list)
    
})
