/*const   $submit = document.getElementById("submit"),
        $username =  document.getElementById("username"),
        $password =  document.getElementById("password"),       
        $visible =  document.getElementById("visible");

document.addEventListener("change",(e)=>{
    if(e.target === $visible){
        if($visible.checked === false) $password.type = "password";
        else $password.type = "text";    
        }
});

document.addEventListener("click",(e)=>{
    if(e.target === $submit){
        if($username.value ==="rob" && $password.value ==="123"  ) {
            e.prevenDefault();
            window.location.href="vista/home.html";
        }
    }
});*/
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que el formulario se envíe de forma tradicional

    // Obtiene los valores de usuario y contraseña
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Validación básica (opcional)
    if (username==="rob" && password==="123") {
        // Redirige a "vista/home.html" después de validar
        window.location.href = "vista/home.html";
    } else {
        alert("Por favor, ingresa usuario y contraseña CORECCTOS.");
    }
});

// Opcional: Mostrar/ocultar contraseña
document.getElementById("visible").addEventListener("change", function() {
    const passwordInput = document.getElementById("password");
    passwordInput.type = this.checked ? "text" : "password";
});