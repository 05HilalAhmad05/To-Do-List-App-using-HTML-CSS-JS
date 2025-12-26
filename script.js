const inputBox = document.getElementById("input-box")
const listContianer = document.getElementById("list-container")

function addTask(){
    if(inputBox.value === ''){
        alert("Please Enter something!")
    }else{
       let li = document.createElement("li")
       li.innerHTML = inputBox.value
       listContianer.appendChild(li)

       let span = document.createElement("span")
       span.innerHTML = "\u00d7" // here this code means special type of icon which is like cross(X)
       li.appendChild(span)
    }
    inputBox.value = '';
    saveData()
}

listContianer.addEventListener('click', function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
        saveData()
    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove()
        saveData()
    }
}, false)

function saveData(){
    localStorage.setItem("data", listContianer.innerHTML)

    saveData()
}


function showData(){
    listContianer.innerHTML = localStorage.getItem("data")
}
showData()