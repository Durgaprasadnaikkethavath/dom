console.log("welcome to JS");

// getElementById()

const heading = document.getElementById("title");
console.log(heading);

// getElementsByClassName()

const items = document.getElementsByClassName("text");
// console.log(items);

//getElementsByTagName()

const paragraphs = document.getElementsByTagName("p");
// console.log(paragraphs);

//querySelector()
document.querySelector(".text");
document.querySelector("#title");
document.querySelector("p");

// querySelectorAll()
// return all matching elements as a NodeList

const item = document.querySelectorAll(".text");

// changing content

// innerHTML
document.getElementById("title").innerHTML = "<h2>Welcome</h2>";

//textContent
document.getElementById("title").textContent = "Durga";

// innerText
document.getElementById("title").innerText = "Prasad Naik";

// changing Attributes
const img = document.getElementById("image");

img.src = "photo.jpg";
img.alt = "Profile";

// setAttribute()
img.setAttribute("width", "200");

// Changing CSS
// const box = document.querySelector(".box");
// box.computedStyleMap.backgroundColor = "blue";
// box.style.color = "white";

// adding and removing classes
const box = document.querySelector(".box");
box.classList.add("active");
box.classList.remove("active");
box.classList.toggle("active");
