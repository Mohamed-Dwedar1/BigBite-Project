const backToTop = document.getElementById("back-to-top");

const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    }
    else {
        backToTop.style.display = "none";
    }

    const scrollTop = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

    const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

    scrollProgress.style.width = progress + "%";
});

backToTop.addEventListener("click",function(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

window.addEventListener("load",function(){
    const loadingScreen = document.getElementById("loading-screen");
    loadingScreen.style.display = "none";
});

const currentYear = document.getElementById("current-year");
currentYear.textContent = new Date().getFullYear();


const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeToggle.textContent = "Light Mode";
    }
    else{
        themeToggle.textContent ="Dark Mode";
    }
});

//علشان نشغل ال سيرفيس ووركر
if("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js");
    });
}
