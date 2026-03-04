
// FILE: Globals.TS.
// PURPOSE: Retrieve a user's formatted username. 
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 

//Returns a user's formatted username: 
export function getFormattedUsername(name: string) {
    
    if (name) {
        const lastInitialIndex = name.search(" ") + 2;
        return name.slice(0, lastInitialIndex) + ".";
    }
    return "";
}