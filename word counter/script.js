let text = document.getElementById("text");

text.addEventListener("input", function () {
  let value = text.value;

  let words = value.trim().split(/\s+/);

  if (value.trim() === "") {
    document.getElementById("words").innerText = 0;
  } else {
    document.getElementById("words").innerText = words.length;
  }
});