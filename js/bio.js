// Define the media query condition for screen size >= 900px
const mediaQuery = window.matchMedia('(min-width: 900px)');
const detailsElement = document.getElementById('bio');

// Function to handle the change event
function handleScreenChange(event) {
    if (event.matches) {
        // Screen width is 900px or more, open the details tag
        detailsElement.open = true;
    } else {
        // Screen width is less than 900px, close the details tag
        detailsElement.open = false; 
    }
}

// Initial check when the script loads
handleScreenChange(mediaQuery);

// Add an event listener to run the function whenever the screen width changes
mediaQuery.addEventListener('change', handleScreenChange);