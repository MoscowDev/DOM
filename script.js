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

bookList.addEventListener("click",(event)=>{
    console.log(event)
    if(event.target.textContent == "delete"){
        const li = event.target.parentNode
        li.remove()


    }
})

addBook.addEventListener("submit",(event)=>{
    event.preventDefault()
    const inputValue = addBook.querySelector("input").value.trim();
    if(inputValue != ""){
        const {li, firstSpanTag,secondSpanTag} = createNewElement();
        appendChild(li, firstSpanTag,secondSpanTag, bookList);
        addTextContent(firstSpanTag, inputValue, secondSpanTag );
        addClassName(firstSpanTag, secondSpanTag)


    } else{
        alert("Oga are you blind! Just add a book" );
    }
})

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

// ensure we select the search input (adjust selector to match your HTML)
const searchBook = document.querySelector("#search-books input") || document.getElementById("search-books");

// safer search handler
searchBook.addEventListener("keyup", (event) => {
  const searchText = event.target.value.toLowerCase();
  const books = document.querySelectorAll("#book-list li");

  books.forEach(li => {
    const titleEl = li.querySelector(".name"); // uses class set by addClassName()
    const title = titleEl ? titleEl.textContent.toLowerCase() : li.textContent.toLowerCase();
    li.style.display = title.includes(searchText) ? "" : "none";
  });
});




