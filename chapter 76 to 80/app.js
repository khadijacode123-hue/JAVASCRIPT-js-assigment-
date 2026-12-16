// var url = window.location.href
// console.log(url)

// var domain = window.location.hostname
// console.log(domain)

// var path = window.location.pathname
// console.log(path)

// var anchor = window.location.hash
// console.log(anchor)

// var google = window.location.href = "https://www.google.com/"
// console.log(google)

// var currentSite = window.location.origin
// var destination = currentSite + "/about.html"
// var final = window.location.href = destination
// console.log(final)
// console.log(destination)

// var currentSite = window.location.origin
// var path = window.location.pathname
// var destinantion =  currentSite + path + "#hello"
// console.log(destinantion)


// var url = document.URL
// console.log(url)

// console.log(window.location.href)
// console.log(window.location.pathname)
// console.log(window.location.hash)

// window.location.assign("https://www.google.com/")
// window.location.replace("https://www.google.com");
// window.location.reload(true)
// console.log(window.location.reload(false),window.location.reload(true))

// console.log(window.location.href = window.location.href)

// var newWindow = window.open()
// newWindow.location.assign("https://www.google.com")

// var monkeyWindow = window.open();
// monkeyWindow.location.assign("https://www.google.com");
var monkeyWindow
function monkey() {
    monkeyWindow = window.open("https://www.google.com", "_blank")
}

function closeMonkey() {
    if (monkeyWindow && !monkeyWindow.closed) {
        monkeyWindow.close()

    }
    console.log(monkeyWindow)

}
closeMonkey()