function signupUser() {
const name = document.getElementById("signupName").value;
const email = document.getElementById("signupEmail").value;
const password = document.getElementById("signupPassword").value;


if (!name || !email || !password) return alert("Please fill all fields");


localStorage.setItem("user", JSON.stringify({ name, email, password }));
alert("Signup successful!");
window.location.href = "login.html";
}


function loginUser() {
const email = document.getElementById("loginEmail").value;
const password = document.getElementById("loginPassword").value;

const user = JSON.parse(localStorage.getItem("user"));

if (!user) return alert("No user found. Please signup first!");

if (email === user.email && password === user.password) {
localStorage.setItem("loggedIn", true);
localStorage.setItem("loggedInUser", JSON.stringify(user));

window.location.href = "feed.html"; 
} else {
alert("Incorrect email or password");
}
}