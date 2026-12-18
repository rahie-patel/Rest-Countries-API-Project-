//import Country interface
import type {Country} from "../src/country.ts";

//create export function for fetching API and storing Country objects
export default{
    async fetch(){
        //vercel api key stored in constant
        const apiKey = process.env["REST_COUNTRIES_API_KEY"];
        if(!apiKey){
            return Response.json({error: "Missing API Key"}, {status: 500});
        }

        //try to fetch countries and store them in a countries constant that stores an array of Country objects
        try{
            //empty initial array that stores countries as it goes through API data
            const countries: Country[] = [];
            let total = 1;
            //for loop to iterate through 100 countries and fetch data from API
            for(let i = 0; i < total; i +=100){
                const response = await fetch(`https://api.restcountries.com/countries/v5?limit=100&offset=${i}`,
                { headers: { Authorization: `Bearer ${apiKey}` } 
                });
                //error for failing to fetch
                if(!response.ok){
                throw new Error("Failed to fetch countries");
                }
                //await response and store in data constant
                const data = await response.json();
                //no idea what to do here had to use AI
                total = data.data.meta.total;

                //start pushing country data into countries(not sure what data.data.objects is)
                for(const country of data.data.objects){
                countries.push(country);
                }
            }
            //had to use AI to help here
            return Response.json(countries, {
                headers: { "Cache-Control": "public, s-maxage=86400" }
            });
    } //catch any unknown errors
    catch{
        return Response.json({ error: "Failed to load countries" }, {status: 502});
    }
}
};