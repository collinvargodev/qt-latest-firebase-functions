
// FILE: SRC > FCM > INDEX.TS.

// PURPOSE: Handle Firebase Push Notifications.

// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 

// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.

//Import Resources:
import * as admin from "firebase-admin";
import {FCM_SOUND_NAME} from "../constants";

//Set Firebase Cloud Messaging:
const messaging = admin.messaging();

//Send Firebase Push Notification: 
export function sendPushNotification(token: null | string | string[], title: string, body: string, data: admin.messaging.DataMessagePayload) {
    
    if (null === token || undefined === token || 0 === token.length) { 
        return null; 
    }
    //
    const payload: admin.messaging.MessagingPayload = {
        notification: {
            title: title,
            body: body,
            sound: FCM_SOUND_NAME,
            badge: "1"
        },
        data: data
    };
    return messaging.sendToDevice(token, payload);
}