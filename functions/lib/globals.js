"use strict";
// FILE: Globals.TS.
// PURPOSE: Retrieve a user's formatted username. 
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFormattedUsername = void 0;
//Returns a user's formatted username: 
function getFormattedUsername(name) {
    if (name) {
        const lastInitialIndex = name.search(" ") + 2;
        return name.slice(0, lastInitialIndex) + ".";
    }
    return "";
}
exports.getFormattedUsername = getFormattedUsername;
//# sourceMappingURL=globals.js.map