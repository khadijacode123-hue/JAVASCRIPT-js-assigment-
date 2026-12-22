function submitted() {
    var userName = document.getElementById("userName")
    var userGmail = document.getElementById("userGmail")
    var userPass = document.getElementById("userPass")

    let obj = {
        userName: userName.value,
        userGmail: userGmail.value,
        userPass: userPass.value
    }
    var local = JSON.parse(localStorage.getItem("users"))
    if (!local) {
        local = []
    }
    local.push(obj)
    localStorage.setItem("users", JSON.stringify(local))
    console.log(local)
    userName.value = ""
    userGmail.value = ""
    userPass.value = ""

    showCard()
}

function showCard(){
    var container = document.getElementById("cardContainer")
}