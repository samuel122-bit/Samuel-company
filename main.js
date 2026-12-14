//const user = prompt("Enter your name: ")
function UpdateDateTime() {
    const now = new Date()
    document.getElementById("datetime").innerHTML = now.toLocaleDateString() + " | " + now.toLocaleTimeString()
    let hours = now.getHours()
    console.log(hours)
    let greeting = ""
    if(hours < 12) {
        greeting = "Good Morning " //+ user
    }
    else if (hours < 18) {
        greeting = "Good Afternoon " //+ user
    } else {
        greeting = "Good Evening " //+ user
    }
    document.getElementById("greeting").innerHTML = greeting
}
setInterval(UpdateDateTime, 1000)
UpdateDateTime()
boxes = document.querySelectorAll(".box, .language")

window.addEventListener("scroll", () => {
    boxes.forEach(box => {
        boxTop = box.getBoundingClientRect().top
        if(boxTop < window.innerHeight - 100) {
            box.classList.add("show")
        }
    })
})
window.dispatchEvent(new Event('scroll'))
