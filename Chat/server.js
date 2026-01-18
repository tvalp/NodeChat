const express = require('express')
const socket = require('socket.io')
const app = express()
const server = app.listen(3000,()=>console.log("Server 3000'de çalışıyor"))
app.use(express.static('public'))
const io = socket(server)

io.on('connection',(socket)=>{
    console.log("Yeni bağlantı: " + socket.id)
    socket.on('chat',data =>{
        io.emit('chat',data) 
    })
    socket.on('typing',data=>{
        socket.broadcast.emit('typing',data)
    })
})
app.get('/',(req,res)=>{
    res.render('index');
})
