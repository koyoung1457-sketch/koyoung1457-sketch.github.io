document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("justSimpleButton");

    button.addEventListener("click", sayHello);
});

function sayHello() {
    alert("서프라이즈(?)!");
}
