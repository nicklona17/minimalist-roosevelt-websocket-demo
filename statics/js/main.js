// this will stop the JS from executing if CSS is disabled or a CSS file fails to load; it will also remove any existing CSS from the DOM
require('check-if-css-is-disabled')()
window.addEventListener('cssDisabled', (event) => {
  // undo any DOM manipulations and then stop any further JS from executing
  document.body.classList.replace('js', 'no-js')
  throw new Error('A CSS file failed to load at some point during the app\'s usage. It is unsafe to execute any further JavaScript if the CSS has not loaded properly.')
})

// replace no-js class with js class which allows us to write css that targets non-js or js enabled users separately
document.body.classList.replace('no-js', 'js')

let socketClient
window.onload = () => {
  const port = document.querySelector('input[type="hidden"][name="port"]').value

  socketClient = new window.WebSocket(`wss://localhost:${port}`)

  socketClient.onopen = () => {
    document.getElementById('clientMessages').innerHTML = `🟢 Connected to wss://localhost:${port}`
  }

  socketClient.onmessage = (event) => {
    document.getElementById('serverMessages').innerHTML += event.data
  }

  socketClient.onclose = () => {
    document.getElementById('clientMessages').innerHTML = '🔴 Disconnected'
  }
}

document.getElementById('button').addEventListener('click', (event) => {
  try {
    const message = document.getElementById('message').value
    if (message) {
      document.getElementById('serverMessages').innerHTML = ''
      document.getElementById('message').value = ''
      socketClient.send(message)
    }
  } catch {
    // fail silently
  }
})
