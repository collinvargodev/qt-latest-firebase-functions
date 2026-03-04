"use strict";
// FILE: SRC > FCM > INDEX.TS.
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendPushNotification = void 0;
// PURPOSE: Handle Firebase Push Notifications.
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 
// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.
//Import Resources:
const admin = require("firebase-admin");
const constants_1 = require("../constants");
//Set Firebase Cloud Messaging:
const messaging = admin.messaging();
//Send Firebase Push Notification: 
function sendPushNotification(token, title, body, data) {
    //
    if (null === token || undefined === token || 0 === token.length) {
        return null;
    }
    //
    const payload = {
        notification: {
            title: title,
            body: body,
            sound: constants_1.FCM_SOUND_NAME,
            badge: "1"
        },
        data: data
    };
    return messaging.sendToDevice(token, payload);
}
exports.sendPushNotification = sendPushNotification;
//# sourceMappingURL=index.js.map