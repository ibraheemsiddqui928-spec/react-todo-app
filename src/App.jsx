import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])


  const addTodo = (event) => {
    event.preventDefault()
    const value = event.target[0].value
    setTodos([...todos, value])
    event.target.reset()
  }


  return (

    <div>
      <form onSubmit={addTodo}>
        <input type="text" required/>
        <button>add</button>
      </form>

      <ul>
        {
          todos.map((element, index) => {
            return <li key={index}>{element}</li>
          })
        }
      </ul>
    </div>
  )
}

export default App
