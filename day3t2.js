function changeContent() {

    // 1. Change heading text
    let heading = document.getElementById("heading");

    heading.innerText = "Modified Heading";

    // 2. Change paragraph color
    let para = document.getElementById("para");

    para.style.color = "pink";

    // 3. Change image
    let image = document.getElementById("image");

    image.src = "newimage.jpg";

    // 4. Add CSS class
    heading.classList.add("highlight");

    // 5. Remove another CSS class
    heading.classList.remove("oldStyle");

}