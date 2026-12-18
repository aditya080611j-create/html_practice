function heading() {
    let heading1 = document.getElementById("knowledge");
    heading1.insertAdjacentHTML('afterbegin', '<h1>Knowledge for a Brighter Tomorrow</h1>')
    let heading2 = document.getElementById("features");
    heading2.insertAdjacentHTML('afterbegin', '<h2>Why Choose LearnHub?</h2>')
    let heading3 = document.getElementById("about");
    heading3.insertAdjacentHTML('afterbegin', '<h2>About LearnHub</h2>')
    let heading4 = document.getElementById("Resources");
    heading4.insertAdjacentHTML('afterbegin', '<h2>Latest Resources</h2>')
    let heading5 = document.getElementById("json-updates");
    heading5.insertAdjacentHTML('afterbegin', ' <h2>More Tutorials</h2>')
}
function navbar() {
    let navbar = document.getElementById("topbar");
    navbar.innerHTML = `<header><i class="fa-solid fa-book-open"></i> LearnHub</header>
    
    <input type="checkbox" id="menu_chk">
    <label for="menu_chk" class="ham_btn"><i class="fa-solid fa-bars"></i></label>
    
    <div class="nav_box">
    <nav>
    <a href="#Home">Home</a>
    <a href="#About">About</a>
    <a href="#Resources">Resources</a>
    <a href="#Courses">Courses</a>
<a href="#Contact">Contact</a>
</nav>
</div>

<a href="#Resources" class="start-btn">Get Started</a>
`}

function card_dictonary() {
    let cards = document.getElementById("Courses");
    const resources = {
        topic: ["Web Development", "Artificial Intelligence", "Data Science"],
        title: ["Introduction to HTML and CSS", "Basics of Machine Learning", "Data Analysis with Python"],
        desc: ["Learn the basics of HTML and CSS to create beautiful and responsive websites", "Understand the core concepts of machine learning with practical examples.", "Learn how to analyse and visualize data using Python and popular libraries."],
        images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSadPj   byOlzd7DVRT7nkPRT1PQ8_7xMexIrBVYtUZHMiQ&s=10", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkOLlPMFEALJXil7IOWC0usMhawefHpH7pBGwL2oBiUg&s=10", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDPwRyZa73_XAmihD0jSktehDGGxszI0kLF5ZuLresWw&s=10"]
    };


    for (let i = 0; i < 3; i++) {
        cards.innerHTML += `
     <div>
<img src="${resources.images[i]}">

<section>
<header>${resources.topic[i]}</header>
<h4>${resources.title[i]}</h4>
<p>${resources.desc[i]}</p>
</section>
</div>
    `
    }

}

function visitcount() {
    let storedVisits = localStorage.getItem("visitorCount");
    let visits;

    if (storedVisits === null) {
        visits = 1;
    } else {
        visits = Number(storedVisits) + 1;
    }

    let traffic;
    if (visits < 50) {
        traffic = "low traffic"
    }
    else if (visits < 150) {
        traffic = "mid traffic"
    }
    else {
        traffic = "high"
    }
    localStorage.setItem("visitorCount", visits);
    let visit = document.querySelector(".box1")
    visit.innerHTML += visits;
    let traffics = document.querySelector(".box2")
    traffics.innerHTML += traffic;
}
async function dynamic_loading(){
let a= await fetch("assignment_aditya_06.json")
if (!a.ok) {
    throw new Error(`HTTP error: ${response.status}`)
}
const data = await a.json();
let card=document.getElementById("morecourse")
data.moreCourses.forEach((e) => {
    card.innerHTML+=`
     <div>
<section>
<header>${e.topic}</header>
<h4>${e.title}</h4>
<p>${e.desc}</p>
</section>
</div>
    `
});
}
visitcount();
navbar();
heading();
card_dictonary();
dynamic_loading();
