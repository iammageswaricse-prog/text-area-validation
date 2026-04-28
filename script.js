var textarea = document.getElementById("myTextArea");
var charCount = document.getElementById("charCount");
textarea.addEventListener("input", function() {
    var count = textarea.value.length;
    charCount.textContent = count + "/200 characters";
    if (count >= 180) {
        charCount.style.color = "red";
    } else if (count >= 150) {
        charCount.style.color = "orange";
    } else {
        charCount.style.color = "black";
    }
});
