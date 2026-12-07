function heading(){
let heading1=document.getElementById("knowledge");
heading1.insertAdjacentHTML('afterbegin','<h1>Knowledge for a Brighter Tomorrow</h1>')
let heading2=document.getElementById("features");
heading2.insertAdjacentHTML('afterbegin','<h2>Why Choose LearnHub?</h2>')
let heading3=document.getElementById("about");
heading3.insertAdjacentHTML('afterbegin','<h2>About LearnHub</h2>')
let heading4=document.getElementById("Resources");
heading4.insertAdjacentHTML('afterbegin','<h2>Latest Resources</h2>')
}
function navbar(){
    const navbar=document.getElementById("topbar");
    navbar.innerHTML=`<header><i class="fa-solid fa-book-open"></i> LearnHub</header>
    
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
navbar();
heading();