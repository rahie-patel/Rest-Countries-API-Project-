//create interface structure for Country object with export to import API data
export interface Country{
    names: {
        common: string;
    },
    capitals: {
        name:string,
        coordinates:{
            lat: number,
            lng: number;
        };
    }[],
    region: string,
    population: number,
    languages : {
        name: string;
    }[],
    currencies:{
        name: string,
    }[],
    subregion: string,
    tlds: string[],
    borders: string[];
    flag:{
        url_svg: string;
    }
}