const INPUT_TD = document.getElementById('todo-input')
const BUTTON_TD = document.getElementById('todo-button')
const MAIN_TD_CARDS = document.querySelector('.todo-lists')
const DELETE_ALL = document.getElementById('todo-deleteAll')
const RESULT_FN = document.getElementById('resultFN')
let todo = JSON.parse(localStorage.getItem('todo')) || []

DELETE_ALL.addEventListener('click', () => {
 localStorage.removeItem("todo")
 todo = []
 RENDER_TD(todo)
})

BUTTON_TD.addEventListener('click', () => {
 ADD_NEW_TD()
})

function ADD_NEW_TD() {
 const validateInput = INPUT_TD.value.trim()
 if (validateInput === '') {
  RESULT_FN.textContent = 'У вас пустой Input'
  RESULT_FN.classList.add('error')

  return
 }

 const newTodo = {
  id: Math.floor(Math.random() * 5000),
  todo: validateInput,
 }

 todo.push(newTodo)
 localStorage.setItem('todo', JSON.stringify(todo))
 INPUT_TD.value = ''
 RENDER_TD(todo)
}

function RENDER_TD(data) {
 if (!Array.isArray(data)) {
  return 'error'
 }

 MAIN_TD_CARDS.innerHTML = ''

 data.forEach((td) => {
  MAIN_TD_CARDS.innerHTML += `
   <div class="todo-item">
   <p class="i">${td.todo}</p>
   <button data-id=${td.id}>❌</button>
   </div>
  `
 })
}

MAIN_TD_CARDS.addEventListener('click', (event) => {
 if (event.target.tagName === 'BUTTON') {
  const id = event.target.dataset.id
  DELETE_ITEM(id)
 }
})

function DELETE_ITEM(id) {
 todo = todo.filter((item) => item.id !== Number(id))
 localStorage.setItem('todo', JSON.stringify(todo))
 RENDER_TD(todo)
}

RENDER_TD(todo)