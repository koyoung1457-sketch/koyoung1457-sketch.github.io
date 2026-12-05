document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("justSimpleButton");

    button.addEventListener("click", sayHello);
});

function sayHello() {
    alert("Hello, World!");
}wq