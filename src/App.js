import React, { useState } from 'react';
import './app.css';

function App() {

  const [toDos, setToDos] = useState([]);
  const [toDo, setToDo] = useState('');

  // Add Task
  const addTask = () => {

    if (toDo.trim() === '') return;

    setToDos([
      ...toDos,
      {
        id: Date.now(),
        text: toDo,
        status: false
      }
    ]);

    setToDo('');
  };

  // Toggle Checkbox
  const toggleStatus = (id, checked) => {

    setToDos(
      toDos.map((item) => {

        if (item.id === id) {

          return {
            ...item,
            status: checked
          };

        }

        return item;

      })
    );

  };

  // Delete Task
  const deleteTask = (id) => {

    setToDos(
      toDos.filter((item) => item.id !== id)
    );

  };

  return (

    <div className="app">

      <div className="todo-container">

        <h1>ToDo List ✨</h1>

        <p className="subtitle">
          Stay focused and productive
        </p>

        {/* Input Section */}
        <div className="input-section">

          <input
            type="text"
            placeholder="Add a task..."
            value={toDo}
            onChange={(e) => setToDo(e.target.value)}
          />

          <button onClick={addTask}>
            Add
          </button>

        </div>

        {/* Todo List */}
        <div className="todos">

          {toDos.map((obj) => {

            return (

              <div className="todo" key={obj.id}>

                <div className="left">

                  <input
                    type="checkbox"
                    checked={obj.status}
                    onChange={(e) =>
                      toggleStatus(obj.id, e.target.checked)
                    }
                  />

                  <p className={obj.status ? 'completed' : ''}>
                    {obj.text}
                  </p>

                </div>

                <div className="right">

                  <i
                    className="fas fa-trash"
                    onClick={() => deleteTask(obj.id)}
                  ></i>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </div>

  );

}

export default App;