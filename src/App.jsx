import PostList from './crud/PostList' 
import PostForm from './crud/PostForm' 
import MessageBox from './crud/MessageBox' 
import { createContext, useState } from 'react' 
export const ApiContext = createContext("") 

export default function App() { 
    const [message, setMessage] = useState("") 
  
    const API_URL = "https://crudcrud.com/api/05ce5f62dda743f1b6553ac226795845/tasks" 
  
    return ( 
        <ApiContext.Provider value={API_URL}> 
            <div style={{ width: "600px", margin: "auto" }}> 
                <h1>CRUD React + API****</h1> 
                <PostForm setMessage={setMessage} /> 
                <PostList setMessage={setMessage} message={message} /> 
                <MessageBox message={message} /> 
            </div> 
        </ApiContext.Provider> 
    ) 
} 