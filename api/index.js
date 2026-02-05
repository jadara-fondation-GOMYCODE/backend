const express = require('express');
// @TODO: IMPORT .env AND CONFIG

const app = express();

// THIS IS / GET ENDPOINT 
app.get('/',(req,res)=>{
    res.send('AZUUL !')
})

app.get('/api/user',(req, res)=>{
    res.json({
            "id":2,
            "firstname": "chi haja",
            "lastname":"lasntname"
        })
})


// @TODO CREATE AND IMPORT PORT FRON .env FILE
const PORT = 3020

// @CRATE /api/user AND SEND JSON FILE 


app.listen(PORT,()=>{
    console.log('Your app is runing in PORT '+ PORT);
})