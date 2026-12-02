const form = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMessage= document.getElementById("error-message");

form.addEventListener("submit",function (event) {
event.preventDefault();
const username = usernameInput.value;
const password =passwordInput.value;
if ((username === "admin" && password === "12345")) {
    window.location.href = "dashboard.html";
}
    else{
errorMessage.textContent ="❌Invalid username or password";
 }  
});


   
    

    


