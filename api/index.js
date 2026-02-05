const express = require('express');
const users = require('./data/users')
// @TODO: IMPORT .env AND CONFIG

const app = express();

// type req.body
app.use(express.json());

// THIS IS / GET ENDPOINT 
app.get('/', (req, res) => {
    res.send('<h1>AZUUL !</h1>')
})

app.get('/api/users', (req, res) => {
    res.json(users)
})

// GET USER BY ID
app.get('/api/user/:id', (req, res) => {
    const user = users.find(student => student.id === Number(req.params.id))
    if (!user) {
        return res.json({ msg: 'user not found!' })
    }
    res.json(user)
})

// POST USER
app.post('/api/user/', (req, res) => {
    const { username, email, photo, status, score } = req.body;

    if ( !email ) {
        return res.status(400).json({
            message: "username, email and status are required"
        });
    }

     const newUser = {
    id: users.length + 1, // simple id generation
    username,
    email,
    photo: photo || "https://i.pravatar.cc/150?img="+ users.length + 1,
    status,
    score: score || 0
  };

  users.push(newUser);

  res.status(201).json(newUser);
})

// @TODO CREATE AND IMPORT PORT FRON .env FILE
const PORT = 3020

// @CRATE /api/user AND SEND JSON FILE 


app.listen(PORT, () => {
    console.log('Your app is runing in PORT ' + PORT);
})