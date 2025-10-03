/* Name this external file gallery.js */

function upDate(previewPic) {
    /* 
    1) Change the background image of the div with id="image" 
       to the source file of the preview image
    
    2) Change the text of the div with id="image" 
       to the alt text of the preview image 
    */

    let imageDiv = document.getElementById("image");
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    imageDiv.innerHTML = previewPic.alt;
}

function unDo() {
    /* 
    1) Change the background image of the div with id="image" 
       back to the original image
    
    2) Change the text of the div with id="image" 
       back to the original text
    */

    let imageDiv = document.getElementById("image");
    imageDiv.style.backgroundImage = "url('')"; // resets back to CSS original
    imageDiv.innerHTML = "Hover over an image below to display here."; // original text from HTML
}
