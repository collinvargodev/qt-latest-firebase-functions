
// FILE: Enumerations.ts. 
// PURPOSE: Sets enumerations for functions.
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 
// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.

// Set UserType enum;
export enum UserType {
    tutor = "tutor",
    learner = "learner",
}

// Set ReportType enum; 
export enum ReportType {
    harassment = "harassment",
    fakeProfile = "fake profile",
    inappropriatePhotos = "innapropriate photos",
    inappropriateMessages = "innapropriate messages"
}

// Set SessionType enum; 
export enum SessionType {
    online = "online",
    inPerson = "in-person"
}

// Set SessionStatus enum; 
export enum SessionStatus {
    pending = "pending",
    started = "started",
    completed = "completed",
    accepted = "accepted",
    cancelled = "cancelled",
    declined = "declined",
}

// Set AccountExportField enum;
export enum AccountExportField {
    age = "age",
    email = "email",
    phone = "phone",
    birthday = "birthday"
}