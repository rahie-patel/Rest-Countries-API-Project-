//connect bootstrap and external css to main.ts
//additional imports
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import sunIcon from "../design/sun-fill.svg";
import moonIcon from "../design/moon.svg";
import type {Country} from "./country.ts";

//add functionality to dark mode button to turn page into dark mode and store in constant
//store htmlbackground via document element
const darkModeButton = document.getElementById('dark-mode-button');
const htmlBackground = document.documentElement;
//store text of background toggle button into constant
const toggleBackgroundText = document.getElementById('theme-label');
const buttonImage = document.getElementById('button-img');


//create event listener to dark mode button
darkModeButton?.addEventListener('click', () => {
    //guard for toggle button, not sure why this is needed but used AI to help for this
    if(!toggleBackgroundText) {
    return;
    }
    //guard for image switch, not sure why this is needed
    if(!(buttonImage instanceof HTMLImageElement)){
        return
    }
    //store html current background in constant to tell if background is light or dark
    const currentTheme = htmlBackground.getAttribute('data-bs-theme');
    //conditional to check what current theme is 
    if(currentTheme === 'light'){
    //set html background to dark if current theme is white
        htmlBackground.setAttribute('data-bs-theme', 'dark');
        //change button toggle text to opposite when switched
        toggleBackgroundText.textContent = 'Light Mode';
        //change image to sun
        buttonImage.src = sunIcon;
    } else if(currentTheme === 'dark'){
        htmlBackground.setAttribute('data-bs-theme', 'light');
        toggleBackgroundText.textContent = 'Dark Mode';
        buttonImage.src = moonIcon;
    }
});

//use query selector all for all the filter buttons
const filterButton = document.querySelectorAll('.dropdown-item');
//store filter button text in constant to change text when region is filtered
const filterButtonText = document.getElementById('filter-button-text');
//for each function to check if any button has been clicked
filterButton.forEach((button) => {
    button.addEventListener('click', () => {
        //guard for filter button text, still don't understand this
        if(!filterButtonText){
            return;
        }
        //change the filter button text to whatever the button text is
        filterButtonText.textContent = button.textContent;
    });
});
//reset to default filter by region button text when the filter by region button is clicked
const filterByRegionButton = document.getElementById('filter-by-region-button');
filterByRegionButton?.addEventListener('click', () => {
    if(!filterButtonText){
        return;
    }
    filterButtonText.textContent = "Filter by Region";
})
//fetch api data 
async function fetchCountries(): Promise<Country[]> {
    const response = await fetch("/api/countries");

    if (!response.ok) {
        throw new Error(`Failed to fetch countries: ${response.status}`);
    }

    return await response.json();
}


//used AI for this part had no clue how to go about this part
function displayCountries(countries:Country[]): void {
    const cardsContainer = document.getElementById("country-cards");
    if (!cardsContainer) return;
        

        cardsContainer.replaceChildren();

        countries.forEach((country) => {
            const column = document.createElement("div");
            column.className = "col";

            column.innerHTML = `
                <div class="card shadow-sm h-100">
                    <img class="card-img-top" alt="">
                    <div class="card-body">
                        <h2 class="card-title fs-5 fw-bold"></h2>
                        <p><strong>Population:</strong> <span class="population"></span></p>
                        <p><strong>Region:</strong> <span class="region"></span></p>
                        <p><strong>Capital:</strong> <span class="capital"></span></p>
                    </div>
                </div>
            `;

            const title = column.querySelector("h2");
            const flag = column.querySelector("img");
            const population = column.querySelector(".population");
            const region = column.querySelector(".region");
            const capital = column.querySelector(".capital");

            if (!title || !flag || !population || !region || !capital) return;

            title.textContent = country.names.common;
            flag.src = country.flag.url_svg;
            population.textContent = country.population.toLocaleString();
            region.textContent = country.region;
            capital.textContent = country.capitals[0]?.name ?? "N/A";

            cardsContainer.appendChild(column);
        });
    
}
let allCountries: Country[] = [];

async function loadCountries(): Promise<void>{
    try{

        allCountries = await fetchCountries();
        displayCountries(allCountries);
        updateFilters(); // Add here
    } catch (error) {
        console.error(error);
    }
}
    } catch (error){
        console.error(error);
    }
}

loadCountries();

const searchInput = document.getElementById("search-bar-input");

if (searchInput instanceof HTMLInputElement) {
    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.toLowerCase().trim();

        const cards = document.querySelectorAll<HTMLElement>("#country-cards > .col");

        cards.forEach((card) => {
            const name = card.querySelector("h2")?.textContent?.toLowerCase() ?? "";

            card.classList.toggle("d-none", !name.includes(searchText));
        });
    });
}

const searchInput = document.getElementById("search-bar-input");
const filterButtonText = document.getElementById("filter-button-text");
const filterButtons = document.querySelectorAll(".dropdown-item");

let selectedRegion = "";

function updateFilters(): void {
    const searchText = searchInput instanceof HTMLInputElement
        ? searchInput.value.toLowerCase().trim()
        : "";

    const cards = document.querySelectorAll<HTMLElement>("#country-cards > .col");

    cards.forEach((card) => {
        const name = card.querySelector("h2")?.textContent?.toLowerCase() ?? "";
        const region = card.querySelector(".region")?.textContent?.trim() ?? "";

        const matchesSearch = name.includes(searchText);
        const matchesRegion = selectedRegion === "" || region === selectedRegion;

        card.classList.toggle("d-none", !matchesSearch || !matchesRegion);
    });
}

searchInput?.addEventListener("input", updateFilters);

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const region = button.textContent?.trim() ?? "";

        selectedRegion = region === "All Regions" ? "" : region;

        if (filterButtonText) {
            filterButtonText.textContent = selectedRegion || "Filter by Region";
        }

        updateFilters();
    });
});