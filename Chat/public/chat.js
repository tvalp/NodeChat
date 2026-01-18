const socket = io.connect('http://192.168.1.105:3000')
//*Digerlerini baglayacagın zaman http://192.168.1.105:3000 ipconfig
//*Deki ip yi depiştir
const sender = document.getElementById("gönderen")
const mesaj = document.getElementById("mesaj")
const buton = document.getElementById("gönder")
const output = document.getElementById("output")
const feedback = document.getElementById("feedback")

buton.addEventListener("click",()=>{
    if(sender.value.trim() && mesaj.value.trim()){
        socket.emit('chat',{
            message : mesaj.value,
            sender : sender.value
        })
        mesaj.value = ""
    }
})

socket.on('chat',data=>{
    const user = data.sender ? data.sender : "Anonim"
    const msg = data.message ? data.message : ""
    output.innerHTML += `<p><strong>${user} : </strong>${msg}</p>`
    feedback.innerHTML = "" // mesaj geldikten sonra "yazıyor" temizlensin
})

mesaj.addEventListener('input',()=>{
    if(sender.value.trim()){
        socket.emit('typing', sender.value)
    }
})

socket.on('typing',data=>{
    feedback.innerHTML = `<p>${data} yazıyor...</p>`
    setTimeout(()=> feedback.innerHTML="", 2000)
})
