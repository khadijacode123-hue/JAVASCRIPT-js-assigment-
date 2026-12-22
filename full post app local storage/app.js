var cardBg
var postCard = document.getElementById("postCard")


function selectImg(src) {

    cardBg = src
    var bgImg = document.getElementsByClassName("bgImg")
    for (var i = 0; i < bgImg.length; i++) {
        // bgImg[i].className = "bgImg"
        bgImg[i].classList.remove("selected")
    }
    event.target.classList.add("selected")
}

function post() {
    var title = document.getElementById("title")
    var desc = document.getElementById("desc")
    if (title.value.trim() && desc.value.trim()) {

        var allPost = JSON.parse(localStorage.getItem("post")) || []
        var obj = {
            inpTitle: title.value,
            inpDesc: desc.value,
            img: cardBg

        }
        allPost.push(obj)
        localStorage.setItem("post", JSON.stringify(allPost))
        renderPost()
        title.value = ""
        desc.value = ""
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Input field is empty",
            footer: "<a href=\"#\">Why do I have this issue?</a>"
        });
    }
}

function renderPost() {

    var allPost = JSON.parse(localStorage.getItem("post")) || []
    // console.log(allPost)
    postCard.innerHTML = ""
    for (let i = allPost.length - 1; i >= 0; i--) {
        // console.log(allPost[i])
        postCard.innerHTML += `
         <div class="card mt-2">
                    <div class="card-header bgColor text-light">
                        @blog
                    </div>
                    <div style="background-image:url('${allPost[i].img}')" class="card-body">
                        <figure>
                            <blockquote class="blockquote">
                                <p>${allPost[i].inpTitle}</p>
                            </blockquote>
                            <figcaption class="blockquote-footer">
                                <em>${allPost[i].inpDesc}</em>
                            </figcaption>
                        </figure>
                        
                    </div>
                    <div class="ms-auto m-2">
                        <button class="btn bgColor text-light px-4" id="editBtn" onclick="editPost(${i})">Edit</button>
                        <button class="btn btn-danger" onclick="deletePost(${i})">Delete</button>
                    </div>
                </div>
     `
    }

}
renderPost()