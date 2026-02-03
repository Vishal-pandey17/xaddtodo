import { useState } from 'react'
import './App.css'

function App() {
    const [item, setItem] = useState("");
    const [items, setItems] = useState("");

    const addItem = () => {
       if(item.trim() === "") return;
       setItems([...items, item]);
       setItem("");
    }

    const removeItem = (index) => {
       setItems(items.filter((_, i) => i !== index));
    }
  return (
      <div className="container">
        <div className="card">
           <h2>Add Items to List</h2>
           <div className="input-row">
              <input
                type='text'
                name='item'
                placeholder='Type something and press Enter'
                value={item}
                onChange={(e) => setItem(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addItem()}
              />

                <button className="add-btn" onClick={addItem}>
                     Add
                </button>
           </div>

           {items.length === 0 ? (
              <p className="empty-text">No items yet. Add your first one!</p>
           ) : (

              <ul className="list">
                {items.map((value, index) => (
                   <li key={index}>
                      <span>{value}</span>
                      <button
                         className='remove-btn'
                         onClick={() => removeItem(index)}
                      >
                        Remove
                      </button>
                   </li>
                ))}
              </ul>
           )}   
        </div>
      </div>
      
  )
}

export default App
