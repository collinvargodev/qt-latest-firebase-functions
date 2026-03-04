"use strict";
// FILE: Enumerations.ts. 
// PURPOSE: Sets enumerations for functions.
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 
// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountExportField = exports.SessionStatus = exports.SessionType = exports.ReportType = exports.UserType = void 0;
// Set UserType enum;
var UserType;
(function (UserType) {
    UserType["tutor"] = "tutor";
    UserType["learner"] = "learner";
})(UserType = exports.UserType || (exports.UserType = {}));
// Set ReportType enum; 
var ReportType;
(function (ReportType) {
    ReportType["harassment"] = "harassment";
    ReportType["fakeProfile"] = "fake profile";
    ReportType["inappropriatePhotos"] = "innapropriate photos";
    ReportType["inappropriateMessages"] = "innapropriate messages";
})(ReportType = exports.ReportType || (exports.ReportType = {}));
// Set SessionType enum; 
var SessionType;
(function (SessionType) {
    SessionType["online"] = "online";
    SessionType["inPerson"] = "in-person";
})(SessionType = exports.SessionType || (exports.SessionType = {}));
// Set SessionStatus enum; 
var SessionStatus;
(function (SessionStatus) {
    SessionStatus["pending"] = "pending";
    SessionStatus["started"] = "started";
    SessionStatus["completed"] = "completed";
    SessionStatus["accepted"] = "accepted";
    SessionStatus["cancelled"] = "cancelled";
    SessionStatus["declined"] = "declined";
})(SessionStatus = exports.SessionStatus || (exports.SessionStatus = {}));
// Set AccountExportField enum;
var AccountExportField;
(function (AccountExportField) {
    AccountExportField["age"] = "age";
    AccountExportField["email"] = "email";
    AccountExportField["phone"] = "phone";
    AccountExportField["birthday"] = "birthday";
})(AccountExportField = exports.AccountExportField || (exports.AccountExportField = {}));
//# sourceMappingURL=enumerations.js.map