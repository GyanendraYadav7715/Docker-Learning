import {useState} from 'react'
 
import './App.css'

function App() {
  const [message, setMessage] = useState('');
   
 
  const handleClick = () => {
    fetch('http://localhost:4000/api/message')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => console.error('Error fetching message:', error));
  }
  return (
    <>
      <h1>Welcome to to the codeura next innovation</h1>
      <button onClick={handleClick}>
        Get data
      </button>
      <p>{message}</p>
    </>
  )
}

export default App
