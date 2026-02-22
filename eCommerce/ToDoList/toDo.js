// let searchBook = document.getElementById("search-books");
// console.log(searchBook)
// let title = document.getElementsByClassName("title");
// console.log(title)
// let list = document.getElementsByTagName("li");

// let searchBookTwo = document.querySelector("#search-books");


// console.log(searchBookTwo)

// let titles = document.querySelectorAll(".title");
// console.log(titles)

const bookList = document.querySelector("#book-list ul");
const addBook = document.getElementById("add-book");

console.log(bookList)
console.log(addBook)

let file = [];

window.addEventListener('DOMContentLoaded',listener =>{
    file = JSON.parse( localStorage.getItem('file')) || [];
    loadFromLocalStorage();
    file.forEach(item => {
        const {li, firstSpanTag,secondSpanTag} = createNewElement();
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        li.appendChild(checkbox);
        appendChild(li, firstSpanTag,secondSpanTag, bookList);
        addTextContent(firstSpanTag, item, secondSpanTag );
        addClassName(firstSpanTag, secondSpanTag)
    });
        

});


bookList.addEventListener("click",(event)=>{
    console.log(event)
    if(event.target.textContent == "delete"){
        const li = event.target.parentNode;
        const titleEl = li.querySelector(".name");
        const title = titleEl ? titleEl.textContent : "";
        const index = file.indexOf(title);
        if(index > -1){
            file.splice(index, 1);
            saveToLocalStorage();
        }
        li.remove();
    }
    if(event.target.type === "checkbox"){
        const li = event.target.parentNode;
        if(event.target.checked){
            li.style.textDecoration = "line-through";
        } else{
            li.style.textDecoration = "none";
        } 
        
    }
            
});

addBook.addEventListener("submit",(event)=>{
    event.preventDefault()
    const inputValue = addBook.querySelector("input").value.trim();
    if(inputValue != ""){
        const {li, firstSpanTag,secondSpanTag} = createNewElement();
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        li.appendChild(checkbox);
        appendChild(li, firstSpanTag,secondSpanTag, bookList);
        addTextContent(firstSpanTag, inputValue, secondSpanTag );
        addClassName(firstSpanTag, secondSpanTag)
        // persist new item
        file.push(inputValue);
        saveToLocalStorage();
        // clear input
        addBook.querySelector("input").value = '';

    } else{
        alert("Oga are you blind! Just add a book" );
    }
})
o

function addClassName(firstSpanTag, secondSpanTag){
    firstSpanTag.classList.add("name");
    secondSpanTag.classList.add("delete");
}

function appendChild(li,firstSpanTag,secondSpanTag, bookList ){
    li.appendChild(firstSpanTag)
    li.appendChild(secondSpanTag)
    bookList.appendChild(li)
}

function createNewElement(){
    const li = document.createElement("li")
    const firstSpanTag = document.createElement("span")
    const secondSpanTag = document.createElement("span")
    return {li,firstSpanTag, secondSpanTag}
}

function addTextContent(firstSpanTag, inputValue,secondSpanTag){
    firstSpanTag.textContent = inputValue
    secondSpanTag.textContent = "delete"
    

}

function saveToLocalStorage(){
    localStorage.setItem('file', JSON.stringify(file));
    console.log("saved");
    console.log(file);
}   

function loadFromLocalStorage(){
    const saveToLocalStorage = localStorage.getItem('file');    
    if(saveToLocalStorage){
        file = JSON.parse(saveToLocalStorage);
    }
}




const searchBook = document.querySelector("#search-books input") || document.getElementById("search-books");


searchBook.addEventListener("keyup", (event) => {
  const searchText = event.target.value.toLowerCase();
  const books = document.querySelectorAll("#book-list li");

  books.forEach(li => {
    const titleEl = li.querySelector(".name");
    const title = titleEl ? titleEl.textContent.toLowerCase() : li.textContent.toLowerCase();
    li.style.display = title.includes(searchText) ? "" : "none";
  });
});





