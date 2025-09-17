const nowPlaying = document.querySelector('.now-playing')
const sharp = document.querySelector('.sharp')
const key = document.querySelector('.key')
const keys = document.querySelectorAll('.key')
const audio = document.querySelector('audio')
const hints = document.querySelectorAll('.hints')

window.addEventListener('keydown' , function(e){
    const key = document.querySelector(`.key[data-key = "${e.keyCode}"]`)
    const audio = document.querySelector(`audio[data-key = "${e.keyCode}"]`)
    if (!key) return

    const keyNote = key.getAttribute('data-note')
    nowPlaying.innerHTML = keyNote
    console.log(keyNote)

    audio.play()
    audio.currentTime = 0
})

function removeTransition(e) {
    this.classList.remove('playing')
}

keys.forEach( key => key.addEventListener('transitionend' , removeTransition))

window.addEventListener('keydown' , playnote)

function playnote(e) {
    const key = document.querySelector(`.key[data-key="${e.keyCode}"]`)
    if (!key) return
    key.classList.add('playing')
}

keys.forEach( key => key.addEventListener('click' , function() {
    key.classList.add('playing')
    const keyCode = key.getAttribute('data-key')
    const audio = document.querySelector(`audio[data-key = "${keyCode}"]`)
    audio.play()
    audio.currentTime = 0
}))

hints.forEach(function(elm , index) {
    elm.style = `transition-delay : ${index * 50}ms `
})
