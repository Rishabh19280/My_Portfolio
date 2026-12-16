gsap.from("#navbar", {
    y: -20,
    opacity: 0,
    duration: 1,
})
gsap.from(".links li", {
    y: -100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "bounce.out",
});
gsap.from("#home", {
    y: 50,
    opacity: 0,
    delay: 0.5,
    duration: 2
})

// All words that will appear in the typing animation
const words = ["Full Stack MERN Developer", "Web Developer", "Python & PHP Programmer", "Aspiring Software Developer"];

// Stores the index of current word
let wordIndex = 0;
// tracks how many characters have been typed
let charIndex = 0;

// Controls whether characters should be deleted or typed
let isDelete = false;

// Select the element where animated text appear
const text = document.querySelector(".details .text span");


// Main fucntion for typing and deleting animation
function typeEffect(){

    // Get the current word form the word array
    let currentWord = words[wordIndex];

    // If isDelete is false, start typing characters
    if(!isDelete){

        // Display characters one by one
        text.innerText = currentWord.substring(0, charIndex+1);

        // Increase character count after typing
        charIndex++;

        // Check if the complete word has been typed
        if(charIndex == currentWord.length){

            // Enable deleting mode
            isDelete = true;

            // Wait 1.5 seconds before deleting the word
            setTimeout(typeEffect,1500);

            // Stop the current function execution
            return;
        }
    }
    // If isDelete is true, start deleting characters
    else{

        // Remove the last character from the displayed word
        text.textContent = currentWord.substring(0, charIndex-1);

        // Decrease character count after deleting
        charIndex--;

        // Check if the complete word has been deleted
        if(charIndex == 0){

            // Switch back to typing mode
            isDelete = false;

            // Move to the next word
            // % words.length makes the animation repeat from the first word
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    // Call the function again with different speed
    // 50ms = deleting speed, 120ms = typing speed
    setTimeout(typeEffect, isDelete ? 80 : 120);
}


// Start the typing animation
typeEffect();