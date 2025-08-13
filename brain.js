const submit = document.getElementById("submit-button")
let lastele = document.getElementById("header")
const shelf = document.querySelector(".shelf");
function books(authname , titlename , pages)  {
    this.author=authname
    this.title=titlename
    this.pages=pages
}
submit.addEventListener("click",function(){
    let authname = document.getElementById("author").value.trim() 
    let titlename= document.getElementById("title").value.trim()
    let pages =    document.getElementById("pages").value.trim()
    if(authname=="" || titlename=="" || pages=="")
    {
        alert("enter correct details")
        document.getElementById("author").value=""
        document.getElementById("title").value=""
        document.getElementById("pages").value=""
    }
     else {
        const newbook = new books(authname,titlename,pages)
        
        const newel = document.createElement("div")
        newel.innerHTML=`
        <h1> book name = </h1> <h2> ${newbook.title} <h2>
        <h1> author name =</h1> <h2> ${newbook.author}</h2>
        <h3> pages = ${newbook.pages}`
       
        shelf.appendChild(newel)
        authname = document.getElementById("author").value=""
        titlename= document.getElementById("title").value=""
        pages =    document.getElementById("pages").value=""
    } 

     
})