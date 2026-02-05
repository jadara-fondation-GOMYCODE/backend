import axios from 'axios'
import { useEffect, useState } from 'react'

import './App.css'

export default function App() {
  const [userName, setUserName] = useState('Loading.......')
  useEffect(()=>{
      axios.get('/api/user')
      .then((result) => {
        setUserName(result.data.firstname)
      }).catch((err) => {
        console.error(err);
      });
  },[])
  return (
    <>
    {/* @TODO FETCH USER DATA FROM /api/user */}
      <h1>{userName}</h1>
    </>
  )
};
