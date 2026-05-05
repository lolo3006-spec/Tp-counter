// 'use client';
// import { useState } from 'react';

// export default function Counter() {
//   const [count, setCount] = useState(0);

//   const handClick = () => {
//     setCount(count + 1);
//   };

//   const lesshandClick = () => {
//     setCount(count - 1);
//   };

//   const resthandClick = () => {
//     setCount(count % 2);
//   };

//   return(
//     <div className="text-center">
//     <div>
//       <p>Counter de click </p>
//       <span>{count}</span>
//     </div>
//     <button onClick={handClick}>Click me</button>
//     <button onClick={lesshandClick}>Less</button>
//     <button onClick={resthandClick}>Rest</button>
//     </div>
//   );
// }

'use client';
import { useState } from 'react';
import Btns from "../components/Btns"

export default function ToDoList() {
    const [tasks, setTasks] = useState<string[]>([]);
    const [input, setInput] = useState("");

    function addTask() {
      setTasks([...tasks, input]);
      setInput("");
    }

    return (
        <div>
            <h1>ToDoList</h1>
            
            <div>
              <input
              placeholder="Nouvelle tâche..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              />
              <button
                onClick={(addTask)}
              >
                Ajouter
              </button>
              <Btns />
            </div>

            <ul>
              {tasks.map((tasks, e) => (
                <li key={e}>
                  <p>{tasks}</p>
                </li>
              ))}
            </ul>
            
        </div>
    )
};
