const time = document.querySelector('#banner')

setInterval(function(){
    let date = new Date()
    time.innerHTML = date.toLocaleTimeString()
}, 1000)