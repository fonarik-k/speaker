let btn =document.querySelector('.recorder')
let record = new webkitSpeechRecognition()
let text = document.querySelector('.pi')

btn.addEventListener('click',()=>{
    record.start()
})
record.onend=()=> {
    alert('recording is over')
}
record.onresult=(smth)=>{
let val =smth.results[0][0].transcript
text.textContent = val
}