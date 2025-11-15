let users = JSON.parse(localStorage.getItem("users") || "[]");

const popup = document.getElementById("popup");
const popupText = document.getElementById("popup-text");
const popupOk = document.getElementById("popup-ok");

if(document.getElementById("login-btn")){

    const loginBtn = document.getElementById("login-btn");
    const goRegisterBtn = document.getElementById("go-register-btn");

    loginBtn.addEventListener("click", () => {
        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value.trim();

        if(!email || !password){
            showPopup("Please fill all fields");
            return;
        }

        const user = users.find(u => u.email === email && u.password === password);
        if(user){
            showPopup("Login Successful");
        } else {
            showPopup("Invalid credentials");
        }
    });

    goRegisterBtn.addEventListener("click", () => {
        window.location.href = "register.html";
    });
}

if(document.getElementById("register-btn")){

    const registerBtn = document.getElementById("register-btn");
    const goLoginBtn = document.getElementById("go-login-btn");

    registerBtn.addEventListener("click", () => {
        const fname = document.getElementById("reg-firstname").value.trim();
        const lname = document.getElementById("reg-lastname").value.trim();
        const email = document.getElementById("reg-email").value.trim();
        const password = document.getElementById("reg-password").value.trim();

        if(!fname || !lname || !email || !password){
            showPopup("Please fill all fields");
            return;
        }

        if(users.find(u => u.email === email)){
            showPopup("Email already registered");
            return;
        }

        users.push({firstname: fname, lastname: lname, email, password});
        localStorage.setItem("users", JSON.stringify(users));
        showPopup("Registration Successful");
    });

    goLoginBtn.addEventListener("click", () => {
        window.location.href = "login.html";
    });
}

popupOk.addEventListener("click", () => {
    popup.style.display = "none";
});

function showPopup(message){
    popupText.textContent = message;
    popup.style.display = "block";
}
