const otp_inputs = document.querySelectorAll(".otp-input")
const timerEl = document.getElementById("timer")
let time = 30
const msg = document.getElementById("msg")
otp_inputs.forEach((otp_input, index) => {
  otp_input.addEventListener("input", (e) => {
    const value = e.target.value
    if(value && index < otp_inputs.length - 1) {
      otp_inputs[index + 1].focus()
    }
  })
  otp_input.addEventListener("keydown", (e) => {
    if(e.key === "Backspace" && !otp_input.value && index > 0) {
      otp_inputs[index - 1].focus()
    }
  })
})
otp_inputs[0].addEventListener("paste", (e) => {
  let paste = (e.clipboardData || window.clipboardData).getData("text")
  paste = paste.slice(0, 6).split("")
  otp_inputs.forEach((otp_input, index) => {
    otp_input.value = paste[index] || ""
  })
  e.preventDefault()
})
const timer = setInterval(() => {
  time --
  timerEl.textContent = time
  if(time <= 0) {
    clearInterval(timer)
    timerEl.textContent = "0"
  }
}, 1000)
function verifyOTP() {
  let otp = ""
  otp_inputs.forEach(input => otp += input.value)
  if(otp.length < 6) {
    msg.textContent = "Please enter complete OTP"
    msg.className = "msg error"
    return
  }
  if (otp === "123456") {
    msg.textContent = "OTP Verified Successfully"
    msg.className = "msg success"
  } else {
    msg.textContent = "Invalid OTP"
    msg.className = "msg error"
  }
}
