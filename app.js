const form = document.querySelector('form')
const author = document.querySelector('#name')
const message = document.querySelector('#message')
const lengthLabel = document.querySelector('output')
const list = document.querySelector('ul')
const count = document.querySelector('#count')
let number = 0

function showError(field, text) {
  document.getElementById(field.id + 'Error').textContent = text
  field.setAttribute('aria-invalid', String(Boolean(text)))
}

function updateLength() {
  lengthLabel.textContent = Array.from(message.value.trim()).length + ' / 200'
}

function updateCount() {
  count.textContent = list.childElementCount
}

function addComment(name, text) {
  const item = document.createElement('li')
  const title = document.createElement('strong')
  const label = document.createElement('span')
  const body = document.createElement('p')
  const remove = document.createElement('button')

  title.textContent = name
  label.textContent = '№ ' + ++number
  body.textContent = text
  remove.textContent = 'Удалить'
  remove.setAttribute('aria-label', 'Удалить комментарий № ' + number)
  remove.addEventListener('click', () => {
    item.remove()
    updateCount()
  })

  item.append(title, label, remove, body)
  list.prepend(item)
  updateCount()
}

form.addEventListener('input', event => {
  showError(event.target, '')
  updateLength()
})

form.addEventListener('submit', event => {
  event.preventDefault()
  const name = author.value.trim()
  const text = message.value.trim()
  const size = Array.from(name).length
  const invalidName = size < 2 || size > 30
  const invalidText = !text || Array.from(text).length > 200

  showError(author, invalidName ? 'Введите имя длиной от 2 до 30 символов.' : '')
  showError(message, invalidText ? 'Введите комментарий длиной от 1 до 200 символов.' : '')
  if (invalidName || invalidText) {
    const field = invalidName ? author : message
    field.focus()
    return
  }

  addComment(name, text)
  form.reset()
  updateLength()
  author.focus()
})
