//connect bootstrap and external css to main.ts
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";

//add functionality to dark mode button to turn page into dark mode and store in constant
//store htmlbackground via document element
const darkModeButton = document.getElementById('dark-mode-button');
const htmlBackground = document.documentElement;

//create event listener to dark mode button
darkModeButton?.addEventListener('click', () => {
    //store html current background in constant to tell if background is light or dark
    const currentTheme = htmlBackground.getAttribute('data-bs-theme');
    //conditional to check what current theme is 
    if(currentTheme === 'light'){
    //set html background to dark if current theme is white
        htmlBackground.setAttribute('data-bs-theme', 'dark');
    } else if(currentTheme === 'dark'){
        htmlBackground.setAttribute('data-bs-theme', 'light');
    }
});