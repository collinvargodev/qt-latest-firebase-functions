
// FILE: src > index.ts. 
// PURPOSE: Set main index typescript file.  
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/28/2022. 
// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.

//Init Firebase Admin & Functions:
import * as admin from "firebase-admin";
import * as functions from "firebase-functions";

//Set main models, constants & enumerations: 
import { SessionStatus, UserType } from "./enumerations";
import { AccountModel, MessageModel, SessionModel, SessionStartModel, StudentModel, TutorModel, QuickRequestModel } from "./models";

//Init Firebase DB:
admin.initializeApp();
const db = admin.database();

//Import 3P Modules
import * as cors from "cors";
import * as express from "express";

//Import 3p Module Classes: 
import * as FCM from "./fcm/index";
import * as Globals from "./globals";
import * as Stripes from "./stripe/index";
import * as Restfuls from "./rest/index";

//Handles App"s Topics List: 
import * as academicsTopic from "./rest/topic/academics.json";
import * as artsTopic from "./rest/topic/arts.json";
import * as autoTopic from "./rest/topic/auto.json";
import * as businessTopic from "./rest/topic/business.json";
import * as healthTopic from "./rest/topic/health.json";
import * as languageTopic from "./rest/topic/language.json";
import * as lifestyleTopic from "./rest/topic/lifestyle.json";
import * as outdoorsTopic from "./rest/topic/outdoors.json";
import * as remedialTopic from "./rest/topic/remedial.json";
import * as sportsTopic from "./rest/topic/sports.json";
import * as techTopic from "./rest/topic/tech.json";
import * as tradesTopic from "./rest/topic/trades.json";

//Set Express:
const app = express();
app.use(cors({ origin: true }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//MARK: - MGMT (Internal):
app.post("/reviews", (req, res) => Restfuls.createReviews(req, res));
app.post("/subjects", (req, res) => Restfuls.updateTutorSubjects(req, res));
app.get("/exports/accounts", (req, res) => Restfuls.exportAccountData(req, res));
app.patch("/tutors/reviews", (req, res) => Restfuls.updateTutorReviews(req, res));
app.patch("/learners/reviews", (req, res) => Restfuls.updateLearnerReviews(req, res));

//Tutor Sort APIs:
app.get("/get-topexperts", (req, res) => Restfuls.getTopExperts(req, res));
app.get("/get-tutors-by-category", (req, res) => Restfuls.getTutorsByCategory(req, res));
app.get("/get-tutors-by-subcategory", (req, res) => Restfuls.getTutorsBySubCategory(req, res));
app.get("/get-tutors-rising-talents", (req, res) => Restfuls.getTutorsRisingTalents(req, res));

//Stripe - Get: 
app.get("/stripes/transactions", (req, res) => Stripes.getTransactions(req, res));
app.get("/stripes/accounts/:id", (req, res) => Stripes.getAccountWithId(req, res));
app.get("/stripes/customers/:id", (req, res) => Stripes.getCustomerWithId(req, res));
app.get("/stripes/customers/:id/cards", (req, res) => Stripes.getCustomerCards(req, res));
app.get("/stripes/accounts/:id/balance", (req, res) => Stripes.getAccountBalance(req, res));
app.get("/stripes/accounts/:id/banks", (req, res) => Stripes.getAllExternalAccounts(req, res));
app.get("/stripes/accounts/:id/transactions", (req, res) => Stripes.getAccountTransactions(req, res));

//Stripe - Post
app.post("/stripes/charges", (req, res) => Stripes.chargePayment(req, res));
app.post("/stripes/accounts", (req, res) => Stripes.createAccount(req, res));
app.post("/stripes/applepay", (req, res) => Stripes.chargeApplePay(req, res));
app.post("/stripes/customers", (req, res) => Stripes.createCustomer(req, res));
app.post("/stripes/accounts/:id/payouts", (req, res) => Stripes.createPayout(req, res));
app.post("/stripes/accounts/:id/banks", (req, res) => Stripes.addExternalAccount(req, res));
app.post("/stripes/customers/:id/sources", (req, res) => Stripes.addSourceToCustomer(req, res));

//Stripe - Delete:
app.delete("/stripes/accounts/:id", (req, res) => Stripes.removeAccount(req, res));
app.delete("/stripes/customers/:id", (req, res) => Stripes.removeCustomer(req, res));
app.delete("/stripes/accounts/:id/banks", (req, res) => Stripes.deleteExternalAccount(req, res));
app.delete("/stripes/customers/:id/sources", (req, res) => Stripes.deleteCustomerSource(req, res));

//Stripe - Put:
app.put("/stripes/accounts/:id/banks/default", (req, res) => Stripes.updateDefaultExternalAccount(req, res));
app.put("/stripes/customers/:id/sources/default", (req, res) => Stripes.updateCustomerDefaultSource(req, res));


//MARK: - MGMT (Internal):
app.post("/reviews", (req, res) => Restfuls.createReviewsV2(req, res));
app.post("/subjects", (req, res) => Restfuls.updateTutorSubjectsV2(req, res));
app.get("/exports/accounts", (req, res) => Restfuls.exportAccountDataV2(req, res));
app.patch("/tutors/reviews", (req, res) => Restfuls.updateTutorReviewsV2(req, res));
app.patch("/learners/reviews", (req, res) => Restfuls.updateLearnerReviewsV2(req, res));

//Tutor Sort APIs:
app.get("/get-topexperts", (req, res) => Restfuls.getTopExpertsV2(req, res));
app.get("/get-tutors-by-category", (req, res) => Restfuls.getTutorsByCategoryV2(req, res));
app.get("/get-tutors-by-subcategory", (req, res) => Restfuls.getTutorsBySubCategoryV2(req, res));
app.get("/get-tutors-rising-talents", (req, res) => Restfuls.getTutorsRisingTalentsV2(req, res));

//Stripe - Get: 
app.get("/stripes/transactions", (req, res) => Stripes.getTransactionsV2(req, res));
app.get("/stripes/accounts/:id", (req, res) => Stripes.getAccountWithIdV2(req, res));
app.get("/stripes/customers/:id", (req, res) => Stripes.getCustomerWithIdV2(req, res));
app.get("/stripes/customers/:id/cards", (req, res) => Stripes.getCustomerCardsV2(req, res));
app.get("/stripes/accounts/:id/balance", (req, res) => Stripes.getAccountBalanceV2(req, res));
app.get("/stripes/accounts/:id/banks", (req, res) => Stripes.getAllExternalAccountsV2(req, res));
app.get("/stripes/accounts/:id/transactions", (req, res) => Stripes.getAccountTransactionsV2(req, res));

//Stripe - Post
app.post("/stripes/charges", (req, res) => Stripes.chargePaymentV2(req, res));
app.post("/stripes/accounts", (req, res) => Stripes.createAccountV2(req, res));
app.post("/stripes/applepay", (req, res) => Stripes.chargeApplePayV2(req, res));
app.post("/stripes/customers", (req, res) => Stripes.createCustomerV2(req, res));
app.post("/stripes/accounts/:id/payouts", (req, res) => Stripes.createPayoutV2(req, res));
app.post("/stripes/accounts/:id/banks", (req, res) => Stripes.addExternalAccountV2(req, res));
app.post("/stripes/customers/:id/sources", (req, res) => Stripes.addSourceToCustomerV2(req, res));

//Stripe - Delete:
app.delete("/stripes/accounts/:id", (req, res) => Stripes.removeAccountV2(req, res));
app.delete("/stripes/customers/:id", (req, res) => Stripes.removeCustomerV2(req, res));
app.delete("/stripes/accounts/:id/banks", (req, res) => Stripes.deleteExternalAccountV2(req, res));
app.delete("/stripes/customers/:id/sources", (req, res) => Stripes.deleteCustomerSourceV2(req, res));

//Stripe - Put:
app.put("/stripes/accounts/:id/banks/default", (req, res) => Stripes.updateDefaultExternalAccountV2(req, res));
app.put("/stripes/customers/:id/sources/default", (req, res) => Stripes.updateCustomerDefaultSourceV2(req, res));

//Handle HTTP Requests:
exports.api = functions.https.onRequest(app);

//Send Push Notifications for Receiving Messages:
exports.receivedMessage = functions.database.ref("/messages/{messageId}").onCreate(async (snapshot, context) => {

    const promises: unknown[] = [];
    const messageId = context.params.messageId;
    const objMessage = new MessageModel(messageId, snapshot.val());

    try {

        //Set Text:
        let text = objMessage.text;

        //Set Title:
        let titleCompletion = " messaged you.";

        //Media Message Notifs:
        if (text === undefined) {
            if (objMessage.sessionRequestId === undefined) {

                text = "Attachment: 1 Media";
                titleCompletion = " sent you an attachment!";

            } else {

                //Session Request Message Notifs:
                if (objMessage.receiverAccountType === "learner") return;
                text = "Session Request";
                titleCompletion = " would like to have a session.";
            }
            //TODO: ^ Add Multiple Cases ^ - e.g: Attachment: 1 Video
        }
        //Connect Request Message Notifs:
        if (objMessage.connectionRequestId) {

            text = "Connection Request";
            titleCompletion = " wants to connect";
        }

        //Set Notificatiion Receiver:
        const refReceiverAccount = await db.ref(`/account/${objMessage.receiverId}`).once("value");
        const objReceiverAccount = new AccountModel(objMessage.receiverId, refReceiverAccount.val());

        //Set Notification Sender:
        const refSenderStudent = await db.ref(`/student-info/${objMessage.senderId}`).once("value");
        const objSenderStudent = new StudentModel(objMessage.senderId, refSenderStudent.val());

        //Get User"s Name for Push Notifications:
        const title = Globals.getFormattedUsername(objSenderStudent.name) + titleCompletion;

        //Notif Data:
        const data = {
            category: "messages",
            identifier: "textMessage",
            receiverId: objMessage.receiverId,
            senderId: objMessage.senderId,
            receiverAccountType: objMessage.receiverAccountType,
            senderAccountType: UserType.learner === objMessage.receiverAccountType ? UserType.tutor : UserType.learner
        };
        //Send Notification:
        promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, text, data));

        //Error:
    } catch (e) {
        console.error(e);
    }
    //Return: 
    return Promise.all(promises);
});
//Accepted Connection Requests:
exports.acceptedCR = functions.database.ref("/connections/{receiverId}/learner/{senderId}").onCreate(async (snapshot, context) => {

    //
    const promises: unknown[] = [];

    //
    const senderId = context.params.senderId;
    const receiverId = context.params.receiverId;

    try {

        //Handle Notification Receiver:
        const refReceiverAccount = await db.ref(`/account/${receiverId}`).once("value");
        const objReceiverAccount = new AccountModel(receiverId, refReceiverAccount.val());

        //Handle Notification Sender:
        const refSenderStudent = await db.ref(`/student-info/${senderId}`).once("value");
        const objSenderStudent = new StudentModel(senderId, refSenderStudent.val());

        //Notif Title:
        const title = "New Connection";

        //Notif Body Text:
        const body = `${Globals.getFormattedUsername(objSenderStudent.name)} accepted your connection request.`;

        //Notif Data:
        const data = {
            receiverAccountType: UserType.learner,
            receiverId: receiverId,
            senderId: senderId
        };
        //Send Notification:
        promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));

        //Error:
    } catch (e) {
        console.error(e);
    }
    //Return:
    return Promise.all(promises);
});
//Notification for QuickRequest Offers:
exports.quickRequestAppliedTo = functions.database.ref("/sessions/{sessionId}").onCreate(async (snapshot, context) => {

    //checkT:
    // const sessionId = context.params.sessionId; //
    const promises: unknown[] = [];
    const sessionValue = snapshot.val();

    try {
        //If QuickRequest is NOT Undefined & NOT Empty:
        if (sessionValue.quickRequestId !== undefined && sessionValue.quickRequestId !== "") {

            //Set "Learner" as Notif Receiver:
            const refReceiverLearner = await db.ref(`/account/${sessionValue.receiverId}`).once("value");
            const objReceiverLearner = new AccountModel(sessionValue.receiverId, refReceiverLearner.val());

            //Set "Tutor" as Notification Sender:
            const refSenderTutor = await db.ref(`/tutor-info/${sessionValue.senderId}`).once("value");
            const objSenderTutor = new TutorModel(sessionValue.senderId, refSenderTutor.val());

            //Set Notification Title:
            const title = "QuickRequest";

            //Set Notification Body Text with User"s Username:
            const body = `${Globals.getFormattedUsername(objSenderTutor.name)} made an offer on your request!`;

            //Notif Data:
            const data = {
                receiverAccountType: UserType.learner,
                receiverId: sessionValue.receiverId,
                senderId: sessionValue.senderId
            };
            //Send Notification:
            promises.push(FCM.sendPushNotification(objReceiverLearner.fcmToken, title, body, data));
        }
    }
    //Error:
    catch (e) {
        console.error(e);
    }
    //Return:
    return Promise.all(promises);
});
//Notification for QuickRequest Status:
exports.newOpportunityAvail = functions.database.ref("/quickRequests/{id}").onCreate(async (snapshot, context) => {

    //MARK: - checkT:
    //const sessionId = context.params.sessionId;

    //
    const promises: unknown[] = [];

    //
    const sessionValue = snapshot.val();
    const subject = sessionValue["subject"];

    //
    const refTutor_info = await db.ref("tutor-info").once("value");
    const docTutor_info = refTutor_info.val();

    //Return Array of Each Tutor ID:
    Object.keys(docTutor_info).forEach(uid => {

        //If tutor posts a QR in Learn mode, 
        //he should NOT get his own req notification:
        if (uid === sessionValue["senderId"]) return;

        //Handle Empty Tutor/Empty Topic Case:
        if (docTutor_info[uid].subjects === undefined
            || docTutor_info[uid].subjects === null) return;

        //Set User Topic to Relevant Topic:
        const userTopics = docTutor_info[uid].subjects;

        //Return Array of Each Tutor"s Topics:
        Object.keys(userTopics).forEach(async u_topic => {

            //If Topic = QR Topic:
            if (u_topic === subject) {
                
                try {

                    //Set Relevant Tutor"s as Notification Receivers:
                    const refReceiverTutor = await db.ref(`/account/${uid}`).once("value");
                    const objReceiverTutor = new AccountModel(uid, refReceiverTutor.val());

                    //Notification Title:
                    const title = "QuickRequest";

                    //Notification Body Text:
                    const body = `Someone needs help with ${subject}, check the opportunities section!`;

                    //Notif Data:
                    const data = {
                        receiverAccountType: UserType.tutor,
                        receiverId: uid,
                        senderId: sessionValue.senderId
                    };
                    //Send Notification to All Relevant Tutors:
                    promises.push(FCM.sendPushNotification(objReceiverTutor.fcmToken, title, body, data));
                }
                //Error:
                catch (e) {
                    console.error(e);
                }
            }
        });
    });
    //Return:
    return Promise.all(promises);
});
//Update Session Statuses (QR & Regular Sessions):
exports.updateSessionStatus = functions.database.ref("/sessions/{sessionId}/status").onUpdate(async (change, context) => {

    //
    const promises: unknown[] = [];
    const sessionId = context.params.sessionId;
    const status: SessionStatus = change.after.val();

    try {
        const refSession = await db.ref(`/sessions/${sessionId}`).once("value");
        const sessionValue = refSession.val();

        //QR Case #1:
        //Sender: Learner | Receiver: Tutor.

        //Ensure QuickRequest is Not Undefined && The Value Does Not Equal Empty: 
        if (sessionValue.quickRequestId !== undefined && sessionValue.quickRequestId !== "") {

            //Learner Accepts Tutor"s Offer:
            if (SessionStatus.accepted === status) {

                //Set Tutor as Notification Receiver:
                const refReceiverTutor = await db.ref(`/account/${sessionValue.senderId}`).once("value");
                const objReceiverTutor = new AccountModel(sessionValue.senderId, refReceiverTutor.val());

                //Set Learner as Notification Sender:
                const refSenderLearner = await db.ref(`/student-info/${sessionValue.receiverId}`).once("value");
                const objSenderLearner = new StudentModel(sessionValue.receiverId, refSenderLearner.val());

                //Set Notification Title:
                const title = "Opportunities";

                //Set Notif Body with Applicable User"s Name - (Username is just First Name, Last Initial):
                const body = `${Globals.getFormattedUsername(objSenderLearner.name)} accepted your session offer!`;

                //Notif Data:
                const data = {
                    receiverAccountType: UserType.tutor,
                    receiverId: sessionValue.senderId,
                    senderId: sessionValue.receiverId
                };
                //Send Push Notification to Tutor Who"s Offer Was Accepted:
                promises.push(FCM.sendPushNotification(objReceiverTutor.fcmToken, title, body, data));
            }

            //QR Case #2 & Case #3:
            //Tutor Cancels Offer || Learner Declines QR App Offer - Send Notification: 

            //If QR Offer is Canceled by Tutor:
            else if (SessionStatus.cancelled === status) {

                //Set The Receiver of Notification as the Sender or Receiver (Optionally):
                const receiverId = sessionValue.cancelledById === sessionValue.senderId ? sessionValue.receiverId : sessionValue.senderId;

                //Fetch & Await for Receiving Account Data:
                const refReceiverAccount = await db.ref(`/account/${receiverId}`).once("value");

                //Prepare the Object to Receive Notification Based on Account:
                const objReceiverAccount = new AccountModel(receiverId, refReceiverAccount.val());

                //Set Name as Str:
                let senderName = "";

                //Case #2 - Tutor Cancels Their Own Offer:
                if (sessionValue.cancelledById === sessionValue.senderId) {

                    //Set Tutor as Notification Sender (When Tutor Cancels Their Offer):
                    const refSenderTutor = await db.ref(`/tutor-info/${sessionValue.senderId}`).once("value");
                    const objSenderTutor = new TutorModel(sessionValue.receiverId, refSenderTutor.val());
                    senderName = Globals.getFormattedUsername(objSenderTutor.name);

                } else {
                    //If Learner Declines a Tutor"s QR Offer - Set Learner as Notification Sender:
                    const refSenderLearner = await db.ref(`/student-info/${sessionValue.receiverId}`).once("value");
                    const objSenderLearner = new StudentModel(sessionValue.receiverId, refSenderLearner.val());
                    senderName = Globals.getFormattedUsername(objSenderLearner.name);
                }
                //Set Notification Title:
                const title = "QuickRequest";

                //Set Notification Body Text:
                const body = `${senderName} cancelled session Offer!`;

                //Notif Data:
                const data = {
                    receiverAccountType: sessionValue.cancelledById === sessionValue.senderId ? UserType.tutor : UserType.learner,
                    receiverId: sessionValue.cancelledById === sessionValue.senderId ? sessionValue.receiverId : sessionValue.senderId,
                    senderId: sessionValue.cancelledById === sessionValue.senderId ? sessionValue.senderId : sessionValue.receiverId
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));
            }

            //Case #3 - Learner Declines a QR Offer: 
            else if (SessionStatus.declined === status) {
                const refReceiverTutor = await db.ref(`/account/${sessionValue.senderId}`).once("value");
                const objReceiverTutor = new AccountModel(sessionValue.senderId, refReceiverTutor.val());

                const refSenderLearner = await db.ref(`/student-info/${sessionValue.receiverId}`).once("value");
                const objSenderLearner = new StudentModel(sessionValue.receiverId, refSenderLearner.val());

                //Set Notification Title:
                const title = "Opportunities";

                //Set Notification Body Text:
                const body = `${Globals.getFormattedUsername(objSenderLearner.name)} declined your offer!`;

                //Notif Data:
                const data = {
                    receiverAccountType: UserType.tutor,
                    receiverId: sessionValue.receiverId,
                    senderId: sessionValue.senderId
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverTutor.fcmToken, title, body, data));
            }
        } else {

            // MARK: Normal Session (4 Cases)

            // Remember: SR = Session Request. 

            // Case 1. SR is Accepted: Sender: Learner | Receiver: Tutor. 
            // Case 2. SR or Session is Canceled: Sender: Tutor & Receiver: Learner || Sender: Learner & Receiver: Tutor. 
            // Case 3. SR is Declined: Sender: Tutor | Receiver: Learner.

            // TODO: Case 4. If Learner Cancels Their Own Session Request. 


            //Set Session Model, if Not QR:
            const objSession = new SessionModel(sessionId, sessionValue);

            //If Session is Accepted:
            if (SessionStatus.accepted === status) {

                //Set Learner to Receive Notification:
                const refReceiverLearner = await db.ref(`/account/${objSession.senderId}`).once("value");
                const objReceiverLearner = new AccountModel(objSession.senderId, refReceiverLearner.val());

                //Set Tutor to Send Notification:
                const refSenderTutor = await db.ref(`/tutor-info/${objSession.receiverId}`).once("value");
                const objSenderTutor = new TutorModel(objSession.receiverId, refSenderTutor.val());

                //Set Notif Title:
                const title = "Session Request Accepted";

                //Set Notif Body Text:
                const body = `${Globals.getFormattedUsername(objSenderTutor.name)} accepted your session request.`;

                //Notif Data:
                const data = {
                    receiverAccountType: UserType.learner,
                    receiverId: objSession.senderId,
                    senderId: objSession.receiverId
                };
                //Send Notification to Learner User:
                promises.push(FCM.sendPushNotification(objReceiverLearner.fcmToken, title, body, data));
            }

            //If Scheduled Session is Canceled:
            else if (status === SessionStatus.cancelled) {

                //Set Receiver as the Person Who Didn't Cancel:
                const receiverId = objSession.cancelledById === objSession.senderId ? objSession.receiverId : objSession.senderId;
                const refReceiverAccount = await db.ref(`/account/${receiverId}`).once("value");
                const objReceiverAccount = new AccountModel(receiverId, refReceiverAccount.val());

                //Set Name as Str:
                let senderName = "";

                //If the SR Sender Cancels (Learner Cancels):
                if (objSession.cancelledById === objSession.senderId) {

                    const refSenderLearner = await db.ref(`/student-info/${objSession.senderId}`).once("value");
                    const objSenderLearner = new StudentModel(objSession.receiverId, refSenderLearner.val());

                    senderName = Globals.getFormattedUsername(objSenderLearner.name);

                } else {

                    //Tutor Declines Session Request: 
                    const refSenderTutor = await db.ref(`/tutor-info/${objSession.receiverId}`).once("value");
                    const objSenderTutor = new TutorModel(objSession.receiverId, refSenderTutor.val());

                    senderName = Globals.getFormattedUsername(objSenderTutor.name);
                }

                //Set Notif Title:
                const title = "Session Canceled";

                //Set Notif Body Text:
                const body = `${senderName} canceled the session.`;

                //Notif Data:
                const data = {
                    receiverAccountType: objSession.cancelledById === objSession.senderId ? UserType.learner : UserType.tutor,
                    receiverId: objSession.cancelledById === objSession.senderId ? objSession.receiverId : objSession.senderId,
                    senderId: objSession.cancelledById === objSession.senderId ? objSession.senderId : objSession.receiverId
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));
            }

            //Case #3  If Tutor Declines SR:
            else if (status === SessionStatus.declined) {

                //Set Learner as Notification Receiver:
                const refReceiverLearner = await db.ref(`/account/${objSession.senderId}`).once("value");
                const objReceiverLearner = new AccountModel(objSession.senderId, refReceiverLearner.val());

                //Set The Tutor as Notification Receiver:
                const refSenderTutor = await db.ref(`/tutor-info/${objSession.receiverId}`).once("value");
                const objSenderTutor = new TutorModel(objSession.receiverId, refSenderTutor.val());

                //Set Notif Title:
                const title = "Session Request Declined";

                //Set Notif Body Text:
                const body = `${Globals.getFormattedUsername(objSenderTutor.name)} declined your session request.`;

                //Notif Data:
                const data = {
                    receiverAccountType: UserType.learner,
                    receiverId: objSession.senderId,
                    senderId: objSession.receiverId
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverLearner.fcmToken, title, body, data));
            }
        }
        //Errors:
    } catch (e) {
        console.error(e);
    }
    //Return:
    return Promise.all(promises);
});
//Handle Data Related to Session Starting & Relative Push Notifications:
exports.sessionStarter = functions.database.ref("/sessionStarts/{uid}/{sessionId}").onCreate(async (snapshot, context) => {

    //Set Parameters:
    const uid = context.params.uid;
    const sessionId = context.params.sessionId;
    const objSessionStart = new SessionStartModel(sessionId, snapshot.val());

    //Starter Checker:
    if (objSessionStart.startedBy !== uid) {
        
        const promises: unknown[] = [];

        try {
            //Set Receiving Account (Learner or Tutor - Doesn't Matter):
            const refReceiverAccount = await db.ref(`/account/${uid}`).once("value");
            const objReceiverAccount = new AccountModel(uid, refReceiverAccount.val());

            //Set Student as Notification Sender:
            const refSenderStudent = await db.ref(`/student-info/${objSessionStart.startedBy}`).once("value");
            const objSenderStudent = new StudentModel(objSessionStart.startedBy, refSenderStudent.val());

            //If "Session" is a QuickCall (Video Call):
            if ("quick-calls" === objSessionStart.sessionType) {

                //Set Notification Title:
                const title = "Video Call";

                //Set Notification Body Text:
                const body = `${Globals.getFormattedUsername(objSenderStudent.name)} is calling you.`;

                //Notif Data:
                const data = {
                    receiverId: uid,
                    senderId: objSessionStart.startedBy,
                    sessionId: objSessionStart.uid,
                    sessionType: objSessionStart.sessionType
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));

            } else {
                //Set Notification Title:
                const title = "Session Starting";

                //Set Notification Body Text:
                const body = `${Globals.getFormattedUsername(objSenderStudent.name)} is starting your session.`;

                //Notif Data:
                const data = {
                    receiverId: uid,
                    senderId: objSessionStart.startedBy,
                    sessionId: objSessionStart.uid,
                    sessionType: objSessionStart.sessionType
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));
            }
            //Errors:
        } catch (e) {
            console.error(e);
        }
        //Return:
        return Promise.all(promises);
    } else {
        return null;
    }
});
//Handling for Missed Video Calls: 
exports.missedVideoCalls = functions.database.ref("/sessionStarts/{uid}/{sessionId}").onDelete(async (snapshot, context) => {

    //Set Video Call Params: 
    const uid = context.params.uid;
    const sessionId = context.params.sessionId;
    const objSessionStart = new SessionStartModel(sessionId, snapshot.val());

    //Starter Checker:
    if (objSessionStart.startedBy !== uid) {

        const promises: unknown[] = [];

        try {

            //Set Receiving Account (Learner or Tutor - Does Not Matter):
            const refReceiverAccount = await db.ref(`/account/${uid}`).once("value");
            const objReceiverAccount = new AccountModel(uid, refReceiverAccount.val());

            //Set Student as Notification Sender (Only Students Can Initiate Video Calls Right Now):
            const refSenderStudent = await db.ref(`/student-info/${objSessionStart.startedBy}`).once("value");
            const objSenderStudent = new StudentModel(objSessionStart.startedBy, refSenderStudent.val());

            //If "sessionType" = "quick-calls" (Video Call):
            if ("quick-calls" === objSessionStart.sessionType) {

                //Set Notification Title:
                const title = "Missed Video Call";

                //Set Notification Body Text:
                const body = `Hey! You missed a call from ${Globals.getFormattedUsername(objSenderStudent.name)}`;

                //Notif Data:
                const data = {
                    receiverId: uid,
                    senderId: objSessionStart.startedBy,
                    sessionId: objSessionStart.uid,
                    sessionType: objSessionStart.sessionType
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));
            }
        } catch (e) {
            console.error(e);
        }
        return Promise.all(promises);
    } else {
        return null;
    }
});

//Extend ~ Tutor Sort:
function extend(dest: any, src: any) {
    Object.keys(src).forEach(item => {
        dest[item] = src[item];
    });
    return dest;
}
//Calculate Date ~ Tutor Sort:
function calcDate(date1: Date, date2: Date) {
    const day = 1000 * 60 * 60 * 24;
    const diff = Math.floor(date1.getTime() - date2.getTime());
    return Math.floor(diff / day);
}

//Main API ~ Tutor Sort:
exports.tutorinfoSort = functions.pubsub.schedule("0 5 * * *").onRun(async () => {

    try {

        //Main:
        const categories: any[] = [];
        const subcategories: any[] = [];

        //Rising Talents:
        const categories_risingTalents: any[] = [];
        const subcategories_risingTalents: any[] = [];

        //Top Experts:
        const categories_topExperts: any[] = [];
        const subcategories_topExperts: any[] = [];

        //Reviews
        const refReviews = await db.ref("review").once("value");
        const docReviews = refReviews.val();

        //Tutors in Subcategories:
        const refCategories = await db.ref("subcategories").once("value");
        const docCategories = refCategories.val();

        //Tutors in Categories:
        const refMainCategories = await db.ref("categories").once("value");
        const docMainCategories = refMainCategories.val();

        //Tutor-Info Database Node: 
        const refTutor_info = await db.ref("tutor-info").once("value");
        let docTutor_info = refTutor_info.val();

        //Account Database Node:
        const refAccount = await db.ref("account").once("value");
        const docAccount = refAccount.val();

        ///
        Object.keys(docMainCategories).forEach(category_name => {
            
            let topicInfo: any;
            let category_data: any;

            switch (category_name) {

                case "academics":
                    category_data = extend(docCategories["extracurricular"], docCategories["language arts"]);
                    category_data = extend(category_data, docCategories["mathematics"]);
                    category_data = extend(category_data, docCategories["social studies"]);
                    category_data = extend(category_data, docCategories["test prep"]);
                    category_data = extend(category_data, docCategories["the sciences"]);
                    topicInfo = academicsTopic;
                    break;

                case "arts":
                    category_data = extend(docCategories["applied arts"], docCategories["art criticism"]);
                    category_data = extend(category_data, docCategories["art history"]);
                    category_data = extend(category_data, docCategories["literary arts"]);
                    category_data = extend(category_data, docCategories["performing arts"]);
                    category_data = extend(category_data, docCategories["visual arts"]);
                    topicInfo = artsTopic;
                    break;

                case "auto":
                    category_data = extend(docCategories["auto design"], docCategories["auto repairs"]);
                    category_data = extend(category_data, docCategories["auto upgrades"]);
                    category_data = extend(category_data, docCategories["automobiles"]);
                    category_data = extend(category_data, docCategories["motor vehicles"]);
                    category_data = extend(category_data, docCategories["vehicle maintenance"]);
                    topicInfo = autoTopic;
                    break;

                case "business":
                    category_data = extend(docCategories["business management"], docCategories["economics & accounting"]);
                    category_data = extend(category_data, docCategories["entrepreneurship"]);
                    category_data = extend(category_data, docCategories["finance & law"]);
                    category_data = extend(category_data, docCategories["information systems"]);
                    category_data = extend(category_data, docCategories["marketing & hospitality"]);
                    topicInfo = businessTopic;
                    break;

                case "health":
                    category_data = extend(docCategories["general health"], docCategories["illness"]);
                    category_data = extend(category_data, docCategories["medicine"]);
                    category_data = extend(category_data, docCategories["nutrition"]);
                    category_data = extend(category_data, docCategories["physical exercise"]);
                    category_data = extend(category_data, docCategories["self-care"]);
                    topicInfo = healthTopic;
                    break;

                case "language":
                    category_data = extend(docCategories["esl"], docCategories["listening"]);
                    category_data = extend(category_data, docCategories["reading"]);
                    category_data = extend(category_data, docCategories["sign language"]);
                    category_data = extend(category_data, docCategories["speaking"]);
                    category_data = extend(category_data, docCategories["writing"]);
                    topicInfo = languageTopic;
                    break;

                case "lifestyle":
                    category_data = extend(docCategories["careers"], docCategories["cooking & baking"]);
                    category_data = extend(category_data, docCategories["creations"]);
                    category_data = extend(category_data, docCategories["fitness"]);
                    category_data = extend(category_data, docCategories["motivation & consulting"]);
                    category_data = extend(category_data, docCategories["travel destinations"]);
                    topicInfo = lifestyleTopic;
                    break;

                case "outdoors":
                    category_data = extend(docCategories["land & water"], docCategories["life identification"]);
                    category_data = extend(category_data, docCategories["outdoor activities"]);
                    category_data = extend(category_data, docCategories["outdoors prep"]);
                    category_data = extend(category_data, docCategories["seasonal"]);
                    category_data = extend(category_data, docCategories["survival"]);
                    topicInfo = outdoorsTopic;
                    break;

                case "remedial":
                    category_data = extend(docCategories["conditions"], docCategories["development"]);
                    category_data = extend(category_data, docCategories["disabilities"]);
                    category_data = extend(category_data, docCategories["impairments"]);
                    category_data = extend(category_data, docCategories["injuries"]);
                    category_data = extend(category_data, docCategories["special education"]);
                    topicInfo = remedialTopic;
                    break;

                case "sports":
                    category_data = extend(docCategories["extreme sports"], docCategories["fantasy sports"]);
                    category_data = extend(category_data, docCategories["mind sports"]);
                    category_data = extend(category_data, docCategories["physical sports"]);
                    category_data = extend(category_data, docCategories["skills training"]);
                    category_data = extend(category_data, docCategories["esports"]);
                    topicInfo = sportsTopic;
                    break;

                case "tech":
                    category_data = extend(docCategories["gaming"], docCategories["hardware"]);
                    category_data = extend(category_data, docCategories["it"]);
                    category_data = extend(category_data, docCategories["programming"]);
                    category_data = extend(category_data, docCategories["software"]);
                    category_data = extend(category_data, docCategories["tech repairs"]);
                    topicInfo = techTopic;
                    break;

                case "trades":
                    category_data = extend(docCategories["construction"], docCategories["general trades"]);
                    category_data = extend(category_data, docCategories["home trades"]);
                    category_data = extend(category_data, docCategories["industrial trades"]);
                    category_data = extend(category_data, docCategories["motive power"]);
                    category_data = extend(category_data, docCategories["service trades"]);
                    topicInfo = tradesTopic;
                    break;
            }
            let topMainExperts: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {
                            Object.keys(topicInfo[subcategory]).forEach(id => {

                                if (u_topic === topicInfo[subcategory][id]) topicExistingStatus = true;
                            });
                        });
                    });

                    if (!topicExistingStatus) {
                        return;
                    }
                    let session_tutor = 0;

                    topMainExperts[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            topMainExperts[uid]["review"] = all_review / session_tutor;
                    }
                    //
                    if (docAccount[uid] && docAccount[uid].online) {

                        const loginedDate = new Date(docAccount[uid].online * 1000);
                        topMainExperts[uid]["loginedDate"] = loginedDate;
                    }
                    const points = session_tutor + parseFloat(topMainExperts[uid]["review"]);

                    //
                    if (topMainExperts[uid]["loginedDate"]) {

                        const today = new Date();
                        topMainExperts[uid]["loginedDate"] = calcDate(today, new Date(topMainExperts[uid]["loginedDate"]));
                    }
                    topMainExperts[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedMainArray_old: any = [];
            const sortedMainArray_recent: any = [];

            //
            Object.keys(topMainExperts).forEach(u_id => {

                if (topMainExperts[u_id].loginedDate !== null
                    && topMainExperts[u_id].loginedDate < 60)

                    sortedMainArray_recent.push({
                        uid: u_id, points: topMainExperts[u_id].points,
                        day: topMainExperts[u_id].loginedDate !== undefined ? topMainExperts[u_id].loginedDate : "1000"
                    });
                else sortedMainArray_old.push({
                    uid: u_id, points: topMainExperts[u_id].points,
                    day: topMainExperts[u_id].loginedDate !== undefined ? topMainExperts[u_id].loginedDate : "1000"
                });
            });
            sortedMainArray_recent.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            sortedMainArray_old.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            topMainExperts = sortedMainArray_recent;

            for (const i in topMainExperts) {
                topMainExperts[i].rank = parseInt(i);
            }
            for (const i in sortedMainArray_old) {

                topMainExperts.push({
                    uid: sortedMainArray_old[i].uid,
                    points: sortedMainArray_old[i].points,
                    day: sortedMainArray_old[i].day,
                    rank: topMainExperts.length
                });
            }
            const category = {
                category_name: category_name,
                count: Object.keys(topMainExperts).length,
                data: topMainExperts
            };
            categories.push(category);

            //Rising Talents: 
            let risingTalents: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                    || docTutor_info[uid].subjects === null) return;

                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {
                            Object.keys(topicInfo[subcategory]).forEach(id => {

                                if (u_topic === topicInfo[subcategory][id]) topicExistingStatus = true;
                            });
                        });
                    });

                    if (!topicExistingStatus) {
                        return;
                    }

                    let session_tutor = 0;

                    risingTalents[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            risingTalents[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].init) {
                        const registerDate = new Date(docAccount[uid].init * 1000);
                        risingTalents[uid]["registerDate"] = registerDate;
                    }
                    const points = session_tutor + parseFloat(risingTalents[uid]["review"]);

                    if (risingTalents[uid]["registerDate"]) {

                        const today = new Date();
                        risingTalents[uid]["registerDate"] = calcDate(today, new Date(risingTalents[uid]["registerDate"]));
                    }
                    risingTalents[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedRisingArray_old: any = [];
            const sortedRisingArray_recent: any = [];

            Object.keys(risingTalents).forEach(u_id => {

                if (risingTalents[u_id].registerDate !== null 
                && parseInt(risingTalents[u_id].registerDate) < 90)

                    sortedRisingArray_recent.push({
                        uid: u_id, points: risingTalents[u_id].points,
                        day: risingTalents[u_id].registerDate !== undefined ? risingTalents[u_id].registerDate : "1000"
                    });

                else sortedRisingArray_old.push({
                    uid: u_id, points: risingTalents[u_id].points,
                    day: risingTalents[u_id].registerDate !== undefined ? risingTalents[u_id].registerDate : "1000"
                });
            });
            sortedRisingArray_recent.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            sortedRisingArray_old.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            risingTalents = sortedRisingArray_recent;

            for (const i in risingTalents) {
                risingTalents[i].rank = parseInt(i);
            }
            for (const i in sortedRisingArray_old) {
                risingTalents.push({
                    uid: sortedRisingArray_old[i].uid,
                    points: sortedRisingArray_old[i].points,
                    day: sortedRisingArray_old[i].day,
                    rank: risingTalents.length
                });
            }
            categories_risingTalents.push({
                category_name: category_name,
                data: risingTalents.splice(0, 25)
            });
            //Fetch Top Experts: 
            let topExperts: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                    || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {
                            Object.keys(topicInfo[subcategory]).forEach(id => {

                                if (u_topic === topicInfo[subcategory][id]) topicExistingStatus = true;
                            });
                        });
                    });

                    if (!topicExistingStatus) {
                        return;
                    }

                    let session_tutor = 0;

                    topExperts[uid] = {
                        review: 0
                    };
                    ///
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            topExperts[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].online) {
                        const loginedDate = new Date(docAccount[uid].online * 1000);
                        topExperts[uid]["loginedDate"] = loginedDate;
                    }
                    const points = session_tutor + parseFloat(topExperts[uid]["review"]);

                    if (topExperts[uid]["loginedDate"]) {

                        const today = new Date();
                        topExperts[uid]["loginedDate"] = calcDate(today, new Date(topExperts[uid]["loginedDate"]));
                    }
                    topExperts[uid]["points"] = points;
                }
                else {
                    delete category_data[uid];
                }
            });
            const sortedArray: any = [];

            Object.keys(topExperts).forEach(u_id => {
                sortedArray.push({
                    uid: u_id, points: topExperts[u_id].points,
                    day: topExperts[u_id].loginedDate !== undefined ? topExperts[u_id].loginedDate : "1000"
                });
            });
            sortedArray.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            topExperts = sortedArray.splice(0, 25);

            for (const i in topExperts) {
                topExperts[i].rank = parseInt(i);
            }
            categories_topExperts.push({
                category_name: category_name,
                count: Object.keys(topExperts).length,
                data: topExperts
            });
        });
        Object.keys(docCategories).forEach(category_name => {

            const category_data = docCategories[category_name];
            let topicInfo: any;

            //Academics:
            if (category_name === "extracurricular"
                || category_name === "test prep"
                || category_name === "the sciences"
                || category_name === "social studies"
                || category_name === "mathematics"
                || category_name === "language arts") {
                topicInfo = academicsTopic[category_name];
            }
            //Arts:
            else if (category_name === "applied arts"
                || category_name === "art criticism"
                || category_name === "art history"
                || category_name === "literary arts"
                || category_name === "performing arts"
                || category_name === "visual arts") {
                topicInfo = artsTopic[category_name];
            }
            //Auto:
            else if (category_name === "auto design"
                || category_name === "auto repairs"
                || category_name === "auto upgrades"
                || category_name === "automobiles"
                || category_name === "motor vehicles"
                || category_name === "vehicle maintenance") {
                topicInfo = autoTopic[category_name];
            }
            //Business:
            else if (category_name === "business management"
                || category_name === "economics & accounting"
                || category_name === "entrepreneurship"
                || category_name === "finance & law"
                || category_name === "information systems"
                || category_name === "marketing & hospitality") {
                topicInfo = businessTopic[category_name];
            }
            //Health:
            else if (category_name === "general health"
                || category_name === "illness"
                || category_name === "medicine"
                || category_name === "nutrition"
                || category_name === "physical exercise"
                || category_name === "self-care") {
                topicInfo = healthTopic[category_name];
            }
            //Language:
            else if (category_name === "esl"
                || category_name === "listening"
                || category_name === "reading"
                || category_name === "sign language"
                || category_name === "speaking"
                || category_name === "writing") {
                topicInfo = languageTopic[category_name];
            }
            //Lifestyle:
            else if (category_name === "careers"
                || category_name === "cooking & baking"
                || category_name === "creations"
                || category_name === "fitness"
                || category_name === "motivation & consulting"
                || category_name === "travel destinations") {
                topicInfo = lifestyleTopic[category_name];
            }
            //Outdoors:
            else if (category_name === "land & water"
                || category_name === "life identification"
                || category_name === "outdoor activities"
                || category_name === "outdoors prep"
                || category_name === "seasonal"
                || category_name === "survival") {
                topicInfo = outdoorsTopic[category_name];
            }
            //Remedial:
            else if (category_name === "conditions"
                || category_name === "development"
                || category_name === "disabilities"
                || category_name === "impairments"
                || category_name === "injuries"
                || category_name === "special education") {
                topicInfo = remedialTopic[category_name];
            }
            //Sports & Gaming:
            else if (category_name === "extreme sports"
                || category_name === "fantasy sports"
                || category_name === "mind sports"
                || category_name === "physical sports"
                || category_name === "skills training"
                || category_name === "esports") {
                topicInfo = sportsTopic[category_name];
            }
            //Technology:
            else if (category_name === "gaming"
                || category_name === "hardware"
                || category_name === "it"
                || category_name === "programming"
                || category_name === "software"
                || category_name === "tech repairs") {
                topicInfo = techTopic[category_name];
            }
            //Trades:
            else if (category_name === "construction"
                || category_name === "general trades"
                || category_name === "home trades"
                || category_name === "industrial trades"
                || category_name === "motive power"
                || category_name === "service trades") {
                topicInfo = tradesTopic[category_name];

            } else {
                return;
            }
            let topSubExperts: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                    || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;
                    
                    //
                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(id => {
                            if (u_topic === topicInfo[id]) topicExistingStatus = true;
                        });
                    });

                    if (!topicExistingStatus) {
                        return;
                    }
                    let session_tutor = 0;

                    topSubExperts[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(id => {

                                if (docReviews[uid].learner[review].sbj === topicInfo[id]) {
                                    all_review += docReviews[uid].learner[review].r;
                                    session_tutor++;
                                }
                            });
                        });
                        if (session_tutor > 0)
                            topSubExperts[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].online) {
                        const loginedDate = new Date(docAccount[uid].online * 1000);
                        topSubExperts[uid]["loginedDate"] = loginedDate;
                    }
                    const points = session_tutor + parseFloat(topSubExperts[uid]["review"]);

                    if (topSubExperts[uid]["loginedDate"]) {

                        const today = new Date();
                        topSubExperts[uid]["loginedDate"] = calcDate(today, new Date(topSubExperts[uid]["loginedDate"]));
                    }
                    topSubExperts[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedSubArray_old: any = [];
            const sortedSubArray_recent: any = [];

            Object.keys(topSubExperts).forEach(u_id => {

                if (topSubExperts[u_id].loginedDate !== null && topSubExperts[u_id].loginedDate < 60)

                    sortedSubArray_recent.push({
                        uid: u_id, points: topSubExperts[u_id].points,
                        day: topSubExperts[u_id].loginedDate !== undefined ? topSubExperts[u_id].loginedDate : "1000"
                    });

                else sortedSubArray_old.push({
                    uid: u_id, points: topSubExperts[u_id].points,
                    day: topSubExperts[u_id].loginedDate !== undefined ? topSubExperts[u_id].loginedDate : "1000"
                });
            });
            sortedSubArray_recent.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            sortedSubArray_old.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });

            topSubExperts = sortedSubArray_recent;

            for (const i in topSubExperts) {
                topSubExperts[i].rank = parseInt(i);
            }
            for (const i in sortedSubArray_old) {
                topSubExperts.push({
                    uid: sortedSubArray_old[i].uid,
                    points: sortedSubArray_old[i].points,
                    day: sortedSubArray_old[i].day,
                    rank: topSubExperts.length
                });
            }
            subcategories.push({
                category_name: category_name,
                count: Object.keys(topSubExperts).length,
                data: topSubExperts
            });
            //get rising talent
            let risingTalents: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                        || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {
                            if (u_topic === topicInfo[subcategory]) topicExistingStatus = true;
                        });
                    });
                    if (!topicExistingStatus) {
                        return;
                    }
                    let session_tutor = 0;

                    risingTalents[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            risingTalents[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].init) {
                        const registerDate = new Date(docAccount[uid].init * 1000);
                        risingTalents[uid]["registerDate"] = registerDate;
                    }

                    const points = session_tutor + parseFloat(risingTalents[uid]["review"]);

                    if (risingTalents[uid]["registerDate"]) {

                        const today = new Date();
                        risingTalents[uid]["registerDate"] = calcDate(today, new Date(risingTalents[uid]["registerDate"]));
                    }
                    risingTalents[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedRisingArray_old: any = [];
            const sortedRisingArray_recent: any = [];

            Object.keys(risingTalents).forEach(u_id => {

                if (risingTalents[u_id].registerDate !== null && parseInt(risingTalents[u_id].registerDate) < 90)

                    sortedRisingArray_recent.push({
                        uid: u_id, points: risingTalents[u_id].points,
                        day: risingTalents[u_id].registerDate !== undefined ? risingTalents[u_id].registerDate : "1000"
                    });

                else sortedRisingArray_old.push({
                    uid: u_id, points: risingTalents[u_id].points,
                    day: risingTalents[u_id].registerDate !== undefined ? risingTalents[u_id].registerDate : "1000"
                });
            });
            sortedRisingArray_recent.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            sortedRisingArray_old.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            risingTalents = sortedRisingArray_recent;

            for (const i in risingTalents) {
                risingTalents[i].rank = parseInt(i);
            }
            for (const i in sortedRisingArray_old) {

                risingTalents.push({
                    uid: sortedRisingArray_old[i].uid,
                    points: sortedRisingArray_old[i].points,
                    day: sortedRisingArray_old[i].day,
                    rank: risingTalents.length
                });
            }
            subcategories_risingTalents.push({
                category_name: category_name,
                data: risingTalents.splice(0, 15)
            });

            //Top Experts: 
            let topExperts: any = [];

            //
            Object.keys(category_data).forEach(uid => {

                //
                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                        || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {

                            if (u_topic === topicInfo[subcategory]) topicExistingStatus = true;
                        });
                    });
                    if (!topicExistingStatus) {
                        return;
                    }
                    let session_tutor = 0;

                    topExperts[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            topExperts[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].online) {

                        const loginedDate = new Date(docAccount[uid].online * 1000);
                        topExperts[uid]["loginedDate"] = loginedDate;
                    }
                    const points = session_tutor + parseFloat(topExperts[uid]["review"]);

                    if (topExperts[uid]["loginedDate"]) {

                        const today = new Date();
                        topExperts[uid]["loginedDate"] = calcDate(today, new Date(topExperts[uid]["loginedDate"]));
                    }
                    topExperts[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedArray: any = [];

            Object.keys(topExperts).forEach(u_id => {

                sortedArray.push({
                    uid: u_id, points: topExperts[u_id].points,
                    day: topExperts[u_id].loginedDate !== undefined ? topExperts[u_id].loginedDate : "1000"
                });
            });
            sortedArray.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            topExperts = sortedArray.splice(0, 15);

            //
            for (const i in topExperts) {
                topExperts[i].rank = parseInt(i);
            }
            subcategories_topExperts.push({
                category_name: category_name,
                count: Object.keys(topExperts).length,
                data: topExperts
            });
        });
        //Top 100 Rising Talents: 
        Object.keys(docTutor_info).forEach(uid => {

            let session_tutor = 0;
            docTutor_info[uid]["review"] = 0;

            if (docReviews[uid] && docReviews[uid].learner) {

                let all_review = 0;

                Object.keys(docReviews[uid].learner).forEach(review => {

                    all_review += docReviews[uid].learner[review].r;
                    session_tutor++;
                });
                if (session_tutor > 0)
                    docTutor_info[uid]["review"] = all_review / session_tutor;
            }
            //
            if (docAccount[uid] && docAccount[uid].init) {

                const registerDate = new Date(docAccount[uid].init * 1000);
                docTutor_info[uid]["registerDate"] = registerDate;
            }
            const points = session_tutor + parseFloat(docTutor_info[uid]["review"]);

            if (docTutor_info[uid]["registerDate"]) {

                const today = new Date();
                docTutor_info[uid]["registerDate"] = calcDate(today, new Date(docTutor_info[uid]["registerDate"]));
            }
            docTutor_info[uid]["points"] = points;
        });
        const sortedArray_old: any = [];
        const sortedArray_recent: any = [];

        Object.keys(docTutor_info).forEach(u_id => {

            if (docTutor_info[u_id].registerDate !== null
                && parseInt(docTutor_info[u_id].registerDate) < 90)

                sortedArray_recent.push({
                    uid: u_id, points: docTutor_info[u_id].points,
                    day: docTutor_info[u_id].registerDate !== undefined ? docTutor_info[u_id].registerDate : "1000"
                });

            else sortedArray_old.push({
                uid: u_id, points: docTutor_info[u_id].points,
                day: docTutor_info[u_id].registerDate !== undefined ? docTutor_info[u_id].registerDate : "1000"
            });
        });
        sortedArray_recent.sort(function (one: any, two: any) {

            if (parseInt(one.points) === parseInt(two.points)) {
                return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
            }
            return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
        });
        sortedArray_old.sort(function (one: any, two: any) {

            if (parseInt(one.points) === parseInt(two.points)) {
                return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
            }
            return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
        });
        docTutor_info = sortedArray_recent;

        for (const i in docTutor_info) {
            docTutor_info[i].rank = parseInt(i);
        }
        for (const i in sortedArray_old) {

            docTutor_info.push({
                uid: sortedArray_old[i].uid,
                points: sortedArray_old[i].points,
                day: sortedArray_old[i].day,
                rank: docTutor_info.length
            });
        }
        //- Set Top Tutors in Ea. Cat. & Subcat. ~ (Main Discover):
        await db.ref("toptutor_sort").child("categories").set(categories);
        await db.ref("toptutor_sort").child("subcategories").set(subcategories);

        //- Set Rising Talents ~ In Main, Cat. & Subcat. (Discover): 
        await db.ref("toptutor_sort").child("categories_risingTalents").set(categories_risingTalents);
        await db.ref("toptutor_sort").child("subcategories_risingTalents").set(subcategories_risingTalents);

        //- Set Top Rising Talents ~ In Main, Cat. & Subcat. (Discover): 
        await db.ref("toptutor_sort").child("risingTalents").set({ data: docTutor_info.splice(0, 100) });

        //- Set Top Top Experts ~ Only In Category & Subcategory (Discover): 
        await db.ref("toptutor_sort").child("categories_topExperts").set(categories_topExperts);
        await db.ref("toptutor_sort").child("subcategories_topExperts").set(subcategories_topExperts);
    }
    catch (e) {
        console.log("error occured : " + e);
    }
});
//Delete Expired QuickRequest Data:
exports.deleteExpiredQRData = functions.pubsub.schedule("0 5 * * *").onRun(async (context) => {

    const promises: unknown[] = [];

    try {

        //
        const refQuickrequests = await db.ref("/quickRequests").once("value");
        const refQuickrequestsCategories = await db.ref("/quickRequestsCategories").once("value");
        const refQuickrequestsSubcategories = await db.ref("/quickRequestSubcategories").once("value");
        //
        const refQuickrequestsSubjects = await db.ref("/quickRequestsSubjects").once("value");
        const refQuickrequestsMetaData = await db.ref("/quickRequestsMetaData").once("value");

        //
        const categories = refQuickrequestsCategories.val();
        const subcategories = refQuickrequestsSubcategories.val();
        const subjects = refQuickrequestsSubjects.val();

        //
        const requests = refQuickrequests.val();
        const metaData = refQuickrequestsMetaData.val();

        //
        for (const key in requests) {

            const request = new QuickRequestModel(requests[key]);
            let expired = false;

            //
            if ((request.expiration.valueOf() + 3600000) < new Date().valueOf()) {
                expired = true;
            }
            //
            if (request.expired || expired) {
                //delete from quickRequests table:
                promises.push(db.ref(`/quickRequests/${key}`).remove());

                // Delete from quickRequestsCategories table:
                for (const category in categories) {

                    const ref = await db.ref(`/quickRequestsCategories/${category}/${key}`).once("value");

                    if (ref.exists()) {
                        promises.push(db.ref(`/quickRequestsCategories/${category}/${key}`).remove());
                    }
                }

                //Delete from quickRequestSubcategories table:
                for (const subcategory in subcategories) {

                    const ref = await db.ref(`/quickRequestSubcategories/${subcategory}/${key}`).once("value");

                    if (ref.exists()) {
                        promises.push(db.ref(`/quickRequestSubcategories/${subcategory}/${key}`).remove());
                    }
                }

                //Delete from quickRequestsSubjects table:
                for (const subject in subjects) {

                    const ref = await db.ref(`/quickRequestsSubjects/${subject}/${key}`).once("value");

                    if (ref.exists()) {
                        promises.push(db.ref(`/quickRequestsSubjects/${subject}/${key}`).remove());
                    }
                }
                //MARK: - TODO: Fix _
                //Delete from quickrequestsMetaData table:
                for (const _ in metaData) {

                    const ref = await db.ref(`/quickRequestsMetaData/${request.senderId}/${key}`).once("value");

                    if (ref.exists()) {
                        promises.push(db.ref(`/quickRequestsMetaData/${request.senderId}/${key}`).remove());
                    }
                }
            }
        }
    } catch (error) {
        console.error(error);
    }
    console.log("Expired quickrequests:" + promises.length);
    return Promise.all(promises);
});
//
exports.updateConnectionsNode = functions.database.ref("/account/{uid}/online").onWrite(async (change, context) => {

    //Set promises & og value:
    const promises: unknown[] = [];

    //
    const uid = context.params.uid;

    //
    const beforeData = change.before.val(); // before the write
    const afterData = change.after.val(); // data after the write
   
    try {
        
        const afterDate = new Date(afterData); 
        const beforeDate = new Date(beforeData);
        const cameOnline = await db.ref(`/account/${uid}/online`).once("value");

        ///
        if (cameOnline.exists() && (afterDate > beforeDate)){

            const userToUpdateAtConnectionNode = await db.ref(`/connections/${uid}`).once("value");
           
            if (userToUpdateAtConnectionNode.exists()) {
                return; 

            } else {
                await db.ref("/connections").set(uid);
            }
        }
    //Errors:
    } catch (e) {
        console.error(e);
    }
    //Return:
    return Promise.all(promises);
});

//Handle HTTP Requests:
exports.api = functions.https.onRequest(app);

//Send Push Notifications for Receiving Messages:
exports.receivedMessageV2 = functions.database.ref("/messages/{messageId}").onCreate(async (snapshot, context) => {

    const promises: unknown[] = [];
    const messageId = context.params.messageId;
    const objMessage = new MessageModel(messageId, snapshot.val());

    try {

        //Set Text:
        let text = objMessage.text;

        //Set Title:
        let titleCompletion = " messaged you.";

        //Media Message Notifs:
        if (text === undefined) {
            if (objMessage.sessionRequestId === undefined) {

                text = "Attachment: 1 Media";
                titleCompletion = " sent you an attachment!";

            } else {

                //Session Request Message Notifs:
                if (objMessage.receiverAccountType === "learner") return;
                text = "Session Request";
                titleCompletion = " would like to have a session.";
            }
            //TODO: ^ Add Multiple Cases ^ - e.g: Attachment: 1 Video
        }
        //Connect Request Message Notifs:
        if (objMessage.connectionRequestId) {

            text = "Connection Request";
            titleCompletion = " wants to connect";
        }

        //Set Notificatiion Receiver:
        const refReceiverAccount = await db.ref(`/account/${objMessage.receiverId}`).once("value");
        const objReceiverAccount = new AccountModel(objMessage.receiverId, refReceiverAccount.val());

        //Set Notification Sender:
        const refSenderStudent = await db.ref(`/student-info/${objMessage.senderId}`).once("value");
        const objSenderStudent = new StudentModel(objMessage.senderId, refSenderStudent.val());

        //Get User"s Name for Push Notifications:
        const title = Globals.getFormattedUsername(objSenderStudent.name) + titleCompletion;

        //Notif Data:
        const data = {
            category: "messages",
            identifier: "textMessage",
            receiverId: objMessage.receiverId,
            senderId: objMessage.senderId,
            receiverAccountType: objMessage.receiverAccountType,
            senderAccountType: UserType.learner === objMessage.receiverAccountType ? UserType.tutor : UserType.learner
        };
        //Send Notification:
        promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, text, data));

        //Error:
    } catch (e) {
        console.error(e);
    }
    //Return: 
    return Promise.all(promises);
});
//Accepted Connection Requests:
exports.acceptedCRV2 = functions.database.ref("/connections/{receiverId}/learner/{senderId}").onCreate(async (snapshot, context) => {

    //
    const promises: unknown[] = [];

    //
    const senderId = context.params.senderId;
    const receiverId = context.params.receiverId;

    try {

        //Handle Notification Receiver:
        const refReceiverAccount = await db.ref(`/account/${receiverId}`).once("value");
        const objReceiverAccount = new AccountModel(receiverId, refReceiverAccount.val());

        //Handle Notification Sender:
        const refSenderStudent = await db.ref(`/student-info/${senderId}`).once("value");
        const objSenderStudent = new StudentModel(senderId, refSenderStudent.val());

        //Notif Title:
        const title = "New Connection";

        //Notif Body Text:
        const body = `${Globals.getFormattedUsername(objSenderStudent.name)} accepted your connection request.`;

        //Notif Data:
        const data = {
            receiverAccountType: UserType.learner,
            receiverId: receiverId,
            senderId: senderId
        };
        //Send Notification:
        promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));

        //Error:
    } catch (e) {
        console.error(e);
    }
    //Return:
    return Promise.all(promises);
});
//Notification for QuickRequest Offers:
exports.quickRequestAppliedToV2 = functions.database.ref("/sessions/{sessionId}").onCreate(async (snapshot, context) => {

    //checkT:
    // const sessionId = context.params.sessionId; //
    const promises: unknown[] = [];
    const sessionValue = snapshot.val();

    try {
        //If QuickRequest is NOT Undefined & NOT Empty:
        if (sessionValue.quickRequestId !== undefined && sessionValue.quickRequestId !== "") {

            //Set "Learner" as Notif Receiver:
            const refReceiverLearner = await db.ref(`/account/${sessionValue.receiverId}`).once("value");
            const objReceiverLearner = new AccountModel(sessionValue.receiverId, refReceiverLearner.val());

            //Set "Tutor" as Notification Sender:
            const refSenderTutor = await db.ref(`/tutor-info/${sessionValue.senderId}`).once("value");
            const objSenderTutor = new TutorModel(sessionValue.senderId, refSenderTutor.val());

            //Set Notification Title:
            const title = "QuickRequest";

            //Set Notification Body Text with User"s Username:
            const body = `${Globals.getFormattedUsername(objSenderTutor.name)} made an offer on your request!`;

            //Notif Data:
            const data = {
                receiverAccountType: UserType.learner,
                receiverId: sessionValue.receiverId,
                senderId: sessionValue.senderId
            };
            //Send Notification:
            promises.push(FCM.sendPushNotification(objReceiverLearner.fcmToken, title, body, data));
        }
    }
    //Error:
    catch (e) {
        console.error(e);
    }
    //Return:
    return Promise.all(promises);
});
//Notification for QuickRequest Status:
exports.newOpportunityAvailV2 = functions.database.ref("/quickRequests/{id}").onCreate(async (snapshot, context) => {

    //MARK: - checkT:
    //const sessionId = context.params.sessionId;

    //
    const promises: unknown[] = [];

    //
    const sessionValue = snapshot.val();
    const subject = sessionValue["subject"];

    //
    const refTutor_info = await db.ref("tutor-info").once("value");
    const docTutor_info = refTutor_info.val();

    //Return Array of Each Tutor ID:
    Object.keys(docTutor_info).forEach(uid => {

        //If tutor posts a QR in Learn mode, 
        //he should NOT get his own req notification:
        if (uid === sessionValue["senderId"]) return;

        //Handle Empty Tutor/Empty Topic Case:
        if (docTutor_info[uid].subjects === undefined
            || docTutor_info[uid].subjects === null) return;

        //Set User Topic to Relevant Topic:
        const userTopics = docTutor_info[uid].subjects;

        //Return Array of Each Tutor"s Topics:
        Object.keys(userTopics).forEach(async u_topic => {

            //If Topic = QR Topic:
            if (u_topic === subject) {
                
                try {

                    //Set Relevant Tutor"s as Notification Receivers:
                    const refReceiverTutor = await db.ref(`/account/${uid}`).once("value");
                    const objReceiverTutor = new AccountModel(uid, refReceiverTutor.val());

                    //Notification Title:
                    const title = "QuickRequest";

                    //Notification Body Text:
                    const body = `Someone needs help with ${subject}, check the opportunities section!`;

                    //Notif Data:
                    const data = {
                        receiverAccountType: UserType.tutor,
                        receiverId: uid,
                        senderId: sessionValue.senderId
                    };
                    //Send Notification to All Relevant Tutors:
                    promises.push(FCM.sendPushNotification(objReceiverTutor.fcmToken, title, body, data));
                }
                //Error:
                catch (e) {
                    console.error(e);
                }
            }
        });
    });
    //Return:
    return Promise.all(promises);
});
//Update Session Statuses (QR & Regular Sessions):
exports.updateSessionStatusV2 = functions.database.ref("/sessions/{sessionId}/status").onUpdate(async (change, context) => {

    //
    const promises: unknown[] = [];
    const sessionId = context.params.sessionId;
    const status: SessionStatus = change.after.val();

    try {
        const refSession = await db.ref(`/sessions/${sessionId}`).once("value");
        const sessionValue = refSession.val();

        //QR Case #1:
        //Sender: Learner | Receiver: Tutor.

        //Ensure QuickRequest is Not Undefined && The Value Does Not Equal Empty: 
        if (sessionValue.quickRequestId !== undefined && sessionValue.quickRequestId !== "") {

            //Learner Accepts Tutor"s Offer:
            if (SessionStatus.accepted === status) {

                //Set Tutor as Notification Receiver:
                const refReceiverTutor = await db.ref(`/account/${sessionValue.senderId}`).once("value");
                const objReceiverTutor = new AccountModel(sessionValue.senderId, refReceiverTutor.val());

                //Set Learner as Notification Sender:
                const refSenderLearner = await db.ref(`/student-info/${sessionValue.receiverId}`).once("value");
                const objSenderLearner = new StudentModel(sessionValue.receiverId, refSenderLearner.val());

                //Set Notification Title:
                const title = "Opportunities";

                //Set Notif Body with Applicable User"s Name - (Username is just First Name, Last Initial):
                const body = `${Globals.getFormattedUsername(objSenderLearner.name)} accepted your session offer!`;

                //Notif Data:
                const data = {
                    receiverAccountType: UserType.tutor,
                    receiverId: sessionValue.senderId,
                    senderId: sessionValue.receiverId
                };
                //Send Push Notification to Tutor Who"s Offer Was Accepted:
                promises.push(FCM.sendPushNotification(objReceiverTutor.fcmToken, title, body, data));
            }

            //QR Case #2 & Case #3:
            //Tutor Cancels Offer || Learner Declines QR App Offer - Send Notification: 

            //If QR Offer is Canceled by Tutor:
            else if (SessionStatus.cancelled === status) {

                //Set The Receiver of Notification as the Sender or Receiver (Optionally):
                const receiverId = sessionValue.cancelledById === sessionValue.senderId ? sessionValue.receiverId : sessionValue.senderId;

                //Fetch & Await for Receiving Account Data:
                const refReceiverAccount = await db.ref(`/account/${receiverId}`).once("value");

                //Prepare the Object to Receive Notification Based on Account:
                const objReceiverAccount = new AccountModel(receiverId, refReceiverAccount.val());

                //Set Name as Str:
                let senderName = "";

                //Case #2 - Tutor Cancels Their Own Offer:
                if (sessionValue.cancelledById === sessionValue.senderId) {

                    //Set Tutor as Notification Sender (When Tutor Cancels Their Offer):
                    const refSenderTutor = await db.ref(`/tutor-info/${sessionValue.senderId}`).once("value");
                    const objSenderTutor = new TutorModel(sessionValue.receiverId, refSenderTutor.val());
                    senderName = Globals.getFormattedUsername(objSenderTutor.name);

                } else {
                    //If Learner Declines a Tutor"s QR Offer - Set Learner as Notification Sender:
                    const refSenderLearner = await db.ref(`/student-info/${sessionValue.receiverId}`).once("value");
                    const objSenderLearner = new StudentModel(sessionValue.receiverId, refSenderLearner.val());
                    senderName = Globals.getFormattedUsername(objSenderLearner.name);
                }
                //Set Notification Title:
                const title = "QuickRequest";

                //Set Notification Body Text:
                const body = `${senderName} cancelled session Offer!`;

                //Notif Data:
                const data = {
                    receiverAccountType: sessionValue.cancelledById === sessionValue.senderId ? UserType.tutor : UserType.learner,
                    receiverId: sessionValue.cancelledById === sessionValue.senderId ? sessionValue.receiverId : sessionValue.senderId,
                    senderId: sessionValue.cancelledById === sessionValue.senderId ? sessionValue.senderId : sessionValue.receiverId
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));
            }

            //Case #3 - Learner Declines a QR Offer: 
            else if (SessionStatus.declined === status) {
                const refReceiverTutor = await db.ref(`/account/${sessionValue.senderId}`).once("value");
                const objReceiverTutor = new AccountModel(sessionValue.senderId, refReceiverTutor.val());

                const refSenderLearner = await db.ref(`/student-info/${sessionValue.receiverId}`).once("value");
                const objSenderLearner = new StudentModel(sessionValue.receiverId, refSenderLearner.val());

                //Set Notification Title:
                const title = "Opportunities";

                //Set Notification Body Text:
                const body = `${Globals.getFormattedUsername(objSenderLearner.name)} declined your offer!`;

                //Notif Data:
                const data = {
                    receiverAccountType: UserType.tutor,
                    receiverId: sessionValue.receiverId,
                    senderId: sessionValue.senderId
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverTutor.fcmToken, title, body, data));
            }
        } else {

            // MARK: Normal Session (4 Cases)

            // Remember: SR = Session Request. 

            // Case 1. SR is Accepted: Sender: Learner | Receiver: Tutor. 
            // Case 2. SR or Session is Canceled: Sender: Tutor & Receiver: Learner || Sender: Learner & Receiver: Tutor. 
            // Case 3. SR is Declined: Sender: Tutor | Receiver: Learner.

            // TODO: Case 4. If Learner Cancels Their Own Session Request. 


            //Set Session Model, if Not QR:
            const objSession = new SessionModel(sessionId, sessionValue);

            //If Session is Accepted:
            if (SessionStatus.accepted === status) {

                //Set Learner to Receive Notification:
                const refReceiverLearner = await db.ref(`/account/${objSession.senderId}`).once("value");
                const objReceiverLearner = new AccountModel(objSession.senderId, refReceiverLearner.val());

                //Set Tutor to Send Notification:
                const refSenderTutor = await db.ref(`/tutor-info/${objSession.receiverId}`).once("value");
                const objSenderTutor = new TutorModel(objSession.receiverId, refSenderTutor.val());

                //Set Notif Title:
                const title = "Session Request Accepted";

                //Set Notif Body Text:
                const body = `${Globals.getFormattedUsername(objSenderTutor.name)} accepted your session request.`;

                //Notif Data:
                const data = {
                    receiverAccountType: UserType.learner,
                    receiverId: objSession.senderId,
                    senderId: objSession.receiverId
                };
                //Send Notification to Learner User:
                promises.push(FCM.sendPushNotification(objReceiverLearner.fcmToken, title, body, data));
            }

            //If Scheduled Session is Canceled:
            else if (status === SessionStatus.cancelled) {

                //Set Receiver as the Person Who Didn't Cancel:
                const receiverId = objSession.cancelledById === objSession.senderId ? objSession.receiverId : objSession.senderId;
                const refReceiverAccount = await db.ref(`/account/${receiverId}`).once("value");
                const objReceiverAccount = new AccountModel(receiverId, refReceiverAccount.val());

                //Set Name as Str:
                let senderName = "";

                //If the SR Sender Cancels (Learner Cancels):
                if (objSession.cancelledById === objSession.senderId) {

                    const refSenderLearner = await db.ref(`/student-info/${objSession.senderId}`).once("value");
                    const objSenderLearner = new StudentModel(objSession.receiverId, refSenderLearner.val());

                    senderName = Globals.getFormattedUsername(objSenderLearner.name);

                } else {

                    //Tutor Declines Session Request: 
                    const refSenderTutor = await db.ref(`/tutor-info/${objSession.receiverId}`).once("value");
                    const objSenderTutor = new TutorModel(objSession.receiverId, refSenderTutor.val());

                    senderName = Globals.getFormattedUsername(objSenderTutor.name);
                }

                //Set Notif Title:
                const title = "Session Canceled";

                //Set Notif Body Text:
                const body = `${senderName} canceled the session.`;

                //Notif Data:
                const data = {
                    receiverAccountType: objSession.cancelledById === objSession.senderId ? UserType.learner : UserType.tutor,
                    receiverId: objSession.cancelledById === objSession.senderId ? objSession.receiverId : objSession.senderId,
                    senderId: objSession.cancelledById === objSession.senderId ? objSession.senderId : objSession.receiverId
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));
            }

            //Case #3  If Tutor Declines SR:
            else if (status === SessionStatus.declined) {

                //Set Learner as Notification Receiver:
                const refReceiverLearner = await db.ref(`/account/${objSession.senderId}`).once("value");
                const objReceiverLearner = new AccountModel(objSession.senderId, refReceiverLearner.val());

                //Set The Tutor as Notification Receiver:
                const refSenderTutor = await db.ref(`/tutor-info/${objSession.receiverId}`).once("value");
                const objSenderTutor = new TutorModel(objSession.receiverId, refSenderTutor.val());

                //Set Notif Title:
                const title = "Session Request Declined";

                //Set Notif Body Text:
                const body = `${Globals.getFormattedUsername(objSenderTutor.name)} declined your session request.`;

                //Notif Data:
                const data = {
                    receiverAccountType: UserType.learner,
                    receiverId: objSession.senderId,
                    senderId: objSession.receiverId
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverLearner.fcmToken, title, body, data));
            }
        }
        //Errors:
    } catch (e) {
        console.error(e);
    }
    //Return:
    return Promise.all(promises);
});
//Handle Data Related to Session Starting & Relative Push Notifications:
exports.sessionStarterV2 = functions.database.ref("/sessionStarts/{uid}/{sessionId}").onCreate(async (snapshot, context) => {

    //Set Parameters:
    const uid = context.params.uid;
    const sessionId = context.params.sessionId;
    const objSessionStart = new SessionStartModel(sessionId, snapshot.val());

    //Starter Checker:
    if (objSessionStart.startedBy !== uid) {
        
        const promises: unknown[] = [];

        try {
            //Set Receiving Account (Learner or Tutor - Doesn't Matter):
            const refReceiverAccount = await db.ref(`/account/${uid}`).once("value");
            const objReceiverAccount = new AccountModel(uid, refReceiverAccount.val());

            //Set Student as Notification Sender:
            const refSenderStudent = await db.ref(`/student-info/${objSessionStart.startedBy}`).once("value");
            const objSenderStudent = new StudentModel(objSessionStart.startedBy, refSenderStudent.val());

            //If "Session" is a QuickCall (Video Call):
            if ("quick-calls" === objSessionStart.sessionType) {

                //Set Notification Title:
                const title = "Video Call";

                //Set Notification Body Text:
                const body = `${Globals.getFormattedUsername(objSenderStudent.name)} is calling you.`;

                //Notif Data:
                const data = {
                    receiverId: uid,
                    senderId: objSessionStart.startedBy,
                    sessionId: objSessionStart.uid,
                    sessionType: objSessionStart.sessionType
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));

            } else {
                //Set Notification Title:
                const title = "Session Starting";

                //Set Notification Body Text:
                const body = `${Globals.getFormattedUsername(objSenderStudent.name)} is starting your session.`;

                //Notif Data:
                const data = {
                    receiverId: uid,
                    senderId: objSessionStart.startedBy,
                    sessionId: objSessionStart.uid,
                    sessionType: objSessionStart.sessionType
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));
            }
            //Errors:
        } catch (e) {
            console.error(e);
        }
        //Return:
        return Promise.all(promises);
    } else {
        return null;
    }
});
//Handling for Missed Video Calls: 
exports.missedVideoCallsV2 = functions.database.ref("/sessionStarts/{uid}/{sessionId}").onDelete(async (snapshot, context) => {

    //Set Video Call Params: 
    const uid = context.params.uid;
    const sessionId = context.params.sessionId;
    const objSessionStart = new SessionStartModel(sessionId, snapshot.val());

    //Starter Checker:
    if (objSessionStart.startedBy !== uid) {

        const promises: unknown[] = [];

        try {

            //Set Receiving Account (Learner or Tutor - Does Not Matter):
            const refReceiverAccount = await db.ref(`/account/${uid}`).once("value");
            const objReceiverAccount = new AccountModel(uid, refReceiverAccount.val());

            //Set Student as Notification Sender (Only Students Can Initiate Video Calls Right Now):
            const refSenderStudent = await db.ref(`/student-info/${objSessionStart.startedBy}`).once("value");
            const objSenderStudent = new StudentModel(objSessionStart.startedBy, refSenderStudent.val());

            //If "sessionType" = "quick-calls" (Video Call):
            if ("quick-calls" === objSessionStart.sessionType) {

                //Set Notification Title:
                const title = "Missed Video Call";

                //Set Notification Body Text:
                const body = `Hey! You missed a call from ${Globals.getFormattedUsername(objSenderStudent.name)}`;

                //Notif Data:
                const data = {
                    receiverId: uid,
                    senderId: objSessionStart.startedBy,
                    sessionId: objSessionStart.uid,
                    sessionType: objSessionStart.sessionType
                };
                //Send Notification:
                promises.push(FCM.sendPushNotification(objReceiverAccount.fcmToken, title, body, data));
            }
        } catch (e) {
            console.error(e);
        }
        return Promise.all(promises);
    } else {
        return null;
    }
});
//Main API ~ Tutor Sort:
exports.tutorinfoSortV2 = functions.pubsub.schedule("0 5 * * *").onRun(async () => {

    try {

        //Main:
        const categories: any[] = [];
        const subcategories: any[] = [];

        //Rising Talents:
        const categories_risingTalents: any[] = [];
        const subcategories_risingTalents: any[] = [];

        //Top Experts:
        const categories_topExperts: any[] = [];
        const subcategories_topExperts: any[] = [];

        //Reviews
        const refReviews = await db.ref("review").once("value");
        const docReviews = refReviews.val();

        //Tutors in Subcategories:
        const refCategories = await db.ref("subcategories").once("value");
        const docCategories = refCategories.val();

        //Tutors in Categories:
        const refMainCategories = await db.ref("categories").once("value");
        const docMainCategories = refMainCategories.val();

        //Tutor-Info Database Node: 
        const refTutor_info = await db.ref("tutor-info").once("value");
        let docTutor_info = refTutor_info.val();

        //Account Database Node:
        const refAccount = await db.ref("account").once("value");
        const docAccount = refAccount.val();

        ///
        Object.keys(docMainCategories).forEach(category_name => {
            
            let topicInfo: any;
            let category_data: any;

            switch (category_name) {

                case "academics":
                    category_data = extend(docCategories["extracurricular"], docCategories["language arts"]);
                    category_data = extend(category_data, docCategories["mathematics"]);
                    category_data = extend(category_data, docCategories["social studies"]);
                    category_data = extend(category_data, docCategories["test prep"]);
                    category_data = extend(category_data, docCategories["the sciences"]);
                    topicInfo = academicsTopic;
                    break;

                case "arts":
                    category_data = extend(docCategories["applied arts"], docCategories["art criticism"]);
                    category_data = extend(category_data, docCategories["art history"]);
                    category_data = extend(category_data, docCategories["literary arts"]);
                    category_data = extend(category_data, docCategories["performing arts"]);
                    category_data = extend(category_data, docCategories["visual arts"]);
                    topicInfo = artsTopic;
                    break;

                case "auto":
                    category_data = extend(docCategories["auto design"], docCategories["auto repairs"]);
                    category_data = extend(category_data, docCategories["auto upgrades"]);
                    category_data = extend(category_data, docCategories["automobiles"]);
                    category_data = extend(category_data, docCategories["motor vehicles"]);
                    category_data = extend(category_data, docCategories["vehicle maintenance"]);
                    topicInfo = autoTopic;
                    break;

                case "business":
                    category_data = extend(docCategories["business management"], docCategories["economics & accounting"]);
                    category_data = extend(category_data, docCategories["entrepreneurship"]);
                    category_data = extend(category_data, docCategories["finance & law"]);
                    category_data = extend(category_data, docCategories["information systems"]);
                    category_data = extend(category_data, docCategories["marketing & hospitality"]);
                    topicInfo = businessTopic;
                    break;

                case "health":
                    category_data = extend(docCategories["general health"], docCategories["illness"]);
                    category_data = extend(category_data, docCategories["medicine"]);
                    category_data = extend(category_data, docCategories["nutrition"]);
                    category_data = extend(category_data, docCategories["physical exercise"]);
                    category_data = extend(category_data, docCategories["self-care"]);
                    topicInfo = healthTopic;
                    break;

                case "language":
                    category_data = extend(docCategories["esl"], docCategories["listening"]);
                    category_data = extend(category_data, docCategories["reading"]);
                    category_data = extend(category_data, docCategories["sign language"]);
                    category_data = extend(category_data, docCategories["speaking"]);
                    category_data = extend(category_data, docCategories["writing"]);
                    topicInfo = languageTopic;
                    break;

                case "lifestyle":
                    category_data = extend(docCategories["careers"], docCategories["cooking & baking"]);
                    category_data = extend(category_data, docCategories["creations"]);
                    category_data = extend(category_data, docCategories["fitness"]);
                    category_data = extend(category_data, docCategories["motivation & consulting"]);
                    category_data = extend(category_data, docCategories["travel destinations"]);
                    topicInfo = lifestyleTopic;
                    break;

                case "outdoors":
                    category_data = extend(docCategories["land & water"], docCategories["life identification"]);
                    category_data = extend(category_data, docCategories["outdoor activities"]);
                    category_data = extend(category_data, docCategories["outdoors prep"]);
                    category_data = extend(category_data, docCategories["seasonal"]);
                    category_data = extend(category_data, docCategories["survival"]);
                    topicInfo = outdoorsTopic;
                    break;

                case "remedial":
                    category_data = extend(docCategories["conditions"], docCategories["development"]);
                    category_data = extend(category_data, docCategories["disabilities"]);
                    category_data = extend(category_data, docCategories["impairments"]);
                    category_data = extend(category_data, docCategories["injuries"]);
                    category_data = extend(category_data, docCategories["special education"]);
                    topicInfo = remedialTopic;
                    break;

                case "sports":
                    category_data = extend(docCategories["extreme sports"], docCategories["fantasy sports"]);
                    category_data = extend(category_data, docCategories["mind sports"]);
                    category_data = extend(category_data, docCategories["physical sports"]);
                    category_data = extend(category_data, docCategories["skills training"]);
                    category_data = extend(category_data, docCategories["esports"]);
                    topicInfo = sportsTopic;
                    break;

                case "tech":
                    category_data = extend(docCategories["gaming"], docCategories["hardware"]);
                    category_data = extend(category_data, docCategories["it"]);
                    category_data = extend(category_data, docCategories["programming"]);
                    category_data = extend(category_data, docCategories["software"]);
                    category_data = extend(category_data, docCategories["tech repairs"]);
                    topicInfo = techTopic;
                    break;

                case "trades":
                    category_data = extend(docCategories["construction"], docCategories["general trades"]);
                    category_data = extend(category_data, docCategories["home trades"]);
                    category_data = extend(category_data, docCategories["industrial trades"]);
                    category_data = extend(category_data, docCategories["motive power"]);
                    category_data = extend(category_data, docCategories["service trades"]);
                    topicInfo = tradesTopic;
                    break;
            }
            let topMainExperts: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {
                            Object.keys(topicInfo[subcategory]).forEach(id => {

                                if (u_topic === topicInfo[subcategory][id]) topicExistingStatus = true;
                            });
                        });
                    });

                    if (!topicExistingStatus) {
                        return;
                    }
                    let session_tutor = 0;

                    topMainExperts[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            topMainExperts[uid]["review"] = all_review / session_tutor;
                    }
                    //
                    if (docAccount[uid] && docAccount[uid].online) {

                        const loginedDate = new Date(docAccount[uid].online * 1000);
                        topMainExperts[uid]["loginedDate"] = loginedDate;
                    }
                    const points = session_tutor + parseFloat(topMainExperts[uid]["review"]);

                    //
                    if (topMainExperts[uid]["loginedDate"]) {

                        const today = new Date();
                        topMainExperts[uid]["loginedDate"] = calcDate(today, new Date(topMainExperts[uid]["loginedDate"]));
                    }
                    topMainExperts[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedMainArray_old: any = [];
            const sortedMainArray_recent: any = [];

            //
            Object.keys(topMainExperts).forEach(u_id => {

                if (topMainExperts[u_id].loginedDate !== null
                    && topMainExperts[u_id].loginedDate < 60)

                    sortedMainArray_recent.push({
                        uid: u_id, points: topMainExperts[u_id].points,
                        day: topMainExperts[u_id].loginedDate !== undefined ? topMainExperts[u_id].loginedDate : "1000"
                    });
                else sortedMainArray_old.push({
                    uid: u_id, points: topMainExperts[u_id].points,
                    day: topMainExperts[u_id].loginedDate !== undefined ? topMainExperts[u_id].loginedDate : "1000"
                });
            });
            sortedMainArray_recent.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            sortedMainArray_old.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            topMainExperts = sortedMainArray_recent;

            for (const i in topMainExperts) {
                topMainExperts[i].rank = parseInt(i);
            }
            for (const i in sortedMainArray_old) {

                topMainExperts.push({
                    uid: sortedMainArray_old[i].uid,
                    points: sortedMainArray_old[i].points,
                    day: sortedMainArray_old[i].day,
                    rank: topMainExperts.length
                });
            }
            const category = {
                category_name: category_name,
                count: Object.keys(topMainExperts).length,
                data: topMainExperts
            };
            categories.push(category);

            //Rising Talents: 
            let risingTalents: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                    || docTutor_info[uid].subjects === null) return;

                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {
                            Object.keys(topicInfo[subcategory]).forEach(id => {

                                if (u_topic === topicInfo[subcategory][id]) topicExistingStatus = true;
                            });
                        });
                    });

                    if (!topicExistingStatus) {
                        return;
                    }

                    let session_tutor = 0;

                    risingTalents[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            risingTalents[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].init) {
                        const registerDate = new Date(docAccount[uid].init * 1000);
                        risingTalents[uid]["registerDate"] = registerDate;
                    }
                    const points = session_tutor + parseFloat(risingTalents[uid]["review"]);

                    if (risingTalents[uid]["registerDate"]) {

                        const today = new Date();
                        risingTalents[uid]["registerDate"] = calcDate(today, new Date(risingTalents[uid]["registerDate"]));
                    }
                    risingTalents[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedRisingArray_old: any = [];
            const sortedRisingArray_recent: any = [];

            Object.keys(risingTalents).forEach(u_id => {

                if (risingTalents[u_id].registerDate !== null 
                && parseInt(risingTalents[u_id].registerDate) < 90)

                    sortedRisingArray_recent.push({
                        uid: u_id, points: risingTalents[u_id].points,
                        day: risingTalents[u_id].registerDate !== undefined ? risingTalents[u_id].registerDate : "1000"
                    });

                else sortedRisingArray_old.push({
                    uid: u_id, points: risingTalents[u_id].points,
                    day: risingTalents[u_id].registerDate !== undefined ? risingTalents[u_id].registerDate : "1000"
                });
            });
            sortedRisingArray_recent.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            sortedRisingArray_old.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            risingTalents = sortedRisingArray_recent;

            for (const i in risingTalents) {
                risingTalents[i].rank = parseInt(i);
            }
            for (const i in sortedRisingArray_old) {
                risingTalents.push({
                    uid: sortedRisingArray_old[i].uid,
                    points: sortedRisingArray_old[i].points,
                    day: sortedRisingArray_old[i].day,
                    rank: risingTalents.length
                });
            }
            categories_risingTalents.push({
                category_name: category_name,
                data: risingTalents.splice(0, 25)
            });
            //Fetch Top Experts: 
            let topExperts: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                    || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {
                            Object.keys(topicInfo[subcategory]).forEach(id => {

                                if (u_topic === topicInfo[subcategory][id]) topicExistingStatus = true;
                            });
                        });
                    });

                    if (!topicExistingStatus) {
                        return;
                    }

                    let session_tutor = 0;

                    topExperts[uid] = {
                        review: 0
                    };
                    ///
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            topExperts[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].online) {
                        const loginedDate = new Date(docAccount[uid].online * 1000);
                        topExperts[uid]["loginedDate"] = loginedDate;
                    }
                    const points = session_tutor + parseFloat(topExperts[uid]["review"]);

                    if (topExperts[uid]["loginedDate"]) {

                        const today = new Date();
                        topExperts[uid]["loginedDate"] = calcDate(today, new Date(topExperts[uid]["loginedDate"]));
                    }
                    topExperts[uid]["points"] = points;
                }
                else {
                    delete category_data[uid];
                }
            });
            const sortedArray: any = [];

            Object.keys(topExperts).forEach(u_id => {
                sortedArray.push({
                    uid: u_id, points: topExperts[u_id].points,
                    day: topExperts[u_id].loginedDate !== undefined ? topExperts[u_id].loginedDate : "1000"
                });
            });
            sortedArray.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            topExperts = sortedArray.splice(0, 25);

            for (const i in topExperts) {
                topExperts[i].rank = parseInt(i);
            }
            categories_topExperts.push({
                category_name: category_name,
                count: Object.keys(topExperts).length,
                data: topExperts
            });
        });
        Object.keys(docCategories).forEach(category_name => {

            const category_data = docCategories[category_name];
            let topicInfo: any;

            //Academics:
            if (category_name === "extracurricular"
                || category_name === "test prep"
                || category_name === "the sciences"
                || category_name === "social studies"
                || category_name === "mathematics"
                || category_name === "language arts") {
                topicInfo = academicsTopic[category_name];
            }
            //Arts:
            else if (category_name === "applied arts"
                || category_name === "art criticism"
                || category_name === "art history"
                || category_name === "literary arts"
                || category_name === "performing arts"
                || category_name === "visual arts") {
                topicInfo = artsTopic[category_name];
            }
            //Auto:
            else if (category_name === "auto design"
                || category_name === "auto repairs"
                || category_name === "auto upgrades"
                || category_name === "automobiles"
                || category_name === "motor vehicles"
                || category_name === "vehicle maintenance") {
                topicInfo = autoTopic[category_name];
            }
            //Business:
            else if (category_name === "business management"
                || category_name === "economics & accounting"
                || category_name === "entrepreneurship"
                || category_name === "finance & law"
                || category_name === "information systems"
                || category_name === "marketing & hospitality") {
                topicInfo = businessTopic[category_name];
            }
            //Health:
            else if (category_name === "general health"
                || category_name === "illness"
                || category_name === "medicine"
                || category_name === "nutrition"
                || category_name === "physical exercise"
                || category_name === "self-care") {
                topicInfo = healthTopic[category_name];
            }
            //Language:
            else if (category_name === "esl"
                || category_name === "listening"
                || category_name === "reading"
                || category_name === "sign language"
                || category_name === "speaking"
                || category_name === "writing") {
                topicInfo = languageTopic[category_name];
            }
            //Lifestyle:
            else if (category_name === "careers"
                || category_name === "cooking & baking"
                || category_name === "creations"
                || category_name === "fitness"
                || category_name === "motivation & consulting"
                || category_name === "travel destinations") {
                topicInfo = lifestyleTopic[category_name];
            }
            //Outdoors:
            else if (category_name === "land & water"
                || category_name === "life identification"
                || category_name === "outdoor activities"
                || category_name === "outdoors prep"
                || category_name === "seasonal"
                || category_name === "survival") {
                topicInfo = outdoorsTopic[category_name];
            }
            //Remedial:
            else if (category_name === "conditions"
                || category_name === "development"
                || category_name === "disabilities"
                || category_name === "impairments"
                || category_name === "injuries"
                || category_name === "special education") {
                topicInfo = remedialTopic[category_name];
            }
            //Sports & Gaming:
            else if (category_name === "extreme sports"
                || category_name === "fantasy sports"
                || category_name === "mind sports"
                || category_name === "physical sports"
                || category_name === "skills training"
                || category_name === "esports") {
                topicInfo = sportsTopic[category_name];
            }
            //Technology:
            else if (category_name === "gaming"
                || category_name === "hardware"
                || category_name === "it"
                || category_name === "programming"
                || category_name === "software"
                || category_name === "tech repairs") {
                topicInfo = techTopic[category_name];
            }
            //Trades:
            else if (category_name === "construction"
                || category_name === "general trades"
                || category_name === "home trades"
                || category_name === "industrial trades"
                || category_name === "motive power"
                || category_name === "service trades") {
                topicInfo = tradesTopic[category_name];

            } else {
                return;
            }
            let topSubExperts: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                    || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;
                    
                    //
                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(id => {
                            if (u_topic === topicInfo[id]) topicExistingStatus = true;
                        });
                    });

                    if (!topicExistingStatus) {
                        return;
                    }
                    let session_tutor = 0;

                    topSubExperts[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(id => {

                                if (docReviews[uid].learner[review].sbj === topicInfo[id]) {
                                    all_review += docReviews[uid].learner[review].r;
                                    session_tutor++;
                                }
                            });
                        });
                        if (session_tutor > 0)
                            topSubExperts[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].online) {
                        const loginedDate = new Date(docAccount[uid].online * 1000);
                        topSubExperts[uid]["loginedDate"] = loginedDate;
                    }
                    const points = session_tutor + parseFloat(topSubExperts[uid]["review"]);

                    if (topSubExperts[uid]["loginedDate"]) {

                        const today = new Date();
                        topSubExperts[uid]["loginedDate"] = calcDate(today, new Date(topSubExperts[uid]["loginedDate"]));
                    }
                    topSubExperts[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedSubArray_old: any = [];
            const sortedSubArray_recent: any = [];

            Object.keys(topSubExperts).forEach(u_id => {

                if (topSubExperts[u_id].loginedDate !== null && topSubExperts[u_id].loginedDate < 60)

                    sortedSubArray_recent.push({
                        uid: u_id, points: topSubExperts[u_id].points,
                        day: topSubExperts[u_id].loginedDate !== undefined ? topSubExperts[u_id].loginedDate : "1000"
                    });

                else sortedSubArray_old.push({
                    uid: u_id, points: topSubExperts[u_id].points,
                    day: topSubExperts[u_id].loginedDate !== undefined ? topSubExperts[u_id].loginedDate : "1000"
                });
            });
            sortedSubArray_recent.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            sortedSubArray_old.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });

            topSubExperts = sortedSubArray_recent;

            for (const i in topSubExperts) {
                topSubExperts[i].rank = parseInt(i);
            }
            for (const i in sortedSubArray_old) {
                topSubExperts.push({
                    uid: sortedSubArray_old[i].uid,
                    points: sortedSubArray_old[i].points,
                    day: sortedSubArray_old[i].day,
                    rank: topSubExperts.length
                });
            }
            subcategories.push({
                category_name: category_name,
                count: Object.keys(topSubExperts).length,
                data: topSubExperts
            });
            //get rising talent
            let risingTalents: any = [];

            Object.keys(category_data).forEach(uid => {

                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                        || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {
                            if (u_topic === topicInfo[subcategory]) topicExistingStatus = true;
                        });
                    });
                    if (!topicExistingStatus) {
                        return;
                    }
                    let session_tutor = 0;

                    risingTalents[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            risingTalents[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].init) {
                        const registerDate = new Date(docAccount[uid].init * 1000);
                        risingTalents[uid]["registerDate"] = registerDate;
                    }

                    const points = session_tutor + parseFloat(risingTalents[uid]["review"]);

                    if (risingTalents[uid]["registerDate"]) {

                        const today = new Date();
                        risingTalents[uid]["registerDate"] = calcDate(today, new Date(risingTalents[uid]["registerDate"]));
                    }
                    risingTalents[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedRisingArray_old: any = [];
            const sortedRisingArray_recent: any = [];

            Object.keys(risingTalents).forEach(u_id => {

                if (risingTalents[u_id].registerDate !== null && parseInt(risingTalents[u_id].registerDate) < 90)

                    sortedRisingArray_recent.push({
                        uid: u_id, points: risingTalents[u_id].points,
                        day: risingTalents[u_id].registerDate !== undefined ? risingTalents[u_id].registerDate : "1000"
                    });

                else sortedRisingArray_old.push({
                    uid: u_id, points: risingTalents[u_id].points,
                    day: risingTalents[u_id].registerDate !== undefined ? risingTalents[u_id].registerDate : "1000"
                });
            });
            sortedRisingArray_recent.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            sortedRisingArray_old.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            risingTalents = sortedRisingArray_recent;

            for (const i in risingTalents) {
                risingTalents[i].rank = parseInt(i);
            }
            for (const i in sortedRisingArray_old) {

                risingTalents.push({
                    uid: sortedRisingArray_old[i].uid,
                    points: sortedRisingArray_old[i].points,
                    day: sortedRisingArray_old[i].day,
                    rank: risingTalents.length
                });
            }
            subcategories_risingTalents.push({
                category_name: category_name,
                data: risingTalents.splice(0, 15)
            });

            //Top Experts: 
            let topExperts: any = [];

            //
            Object.keys(category_data).forEach(uid => {

                //
                if (docTutor_info[uid]) {

                    if (docTutor_info[uid].subjects === undefined
                        || docTutor_info[uid].subjects === null) return;

                    //
                    let topicExistingStatus = false;
                    const userTopics = docTutor_info[uid].subjects;

                    Object.keys(userTopics).forEach(u_topic => {
                        Object.keys(topicInfo).forEach(subcategory => {

                            if (u_topic === topicInfo[subcategory]) topicExistingStatus = true;
                        });
                    });
                    if (!topicExistingStatus) {
                        return;
                    }
                    let session_tutor = 0;

                    topExperts[uid] = {
                        review: 0
                    };
                    if (docReviews[uid] && docReviews[uid].learner) {

                        let all_review = 0;

                        Object.keys(docReviews[uid].learner).forEach(review => {
                            Object.keys(topicInfo).forEach(subcategory => {
                                Object.keys(topicInfo[subcategory]).forEach(id => {

                                    if (docReviews[uid].learner[review].sbj === topicInfo[subcategory][id]) {
                                        all_review += docReviews[uid].learner[review].r;
                                        session_tutor++;
                                    }
                                });
                            });
                        });
                        if (session_tutor > 0)
                            topExperts[uid]["review"] = all_review / session_tutor;
                    }
                    if (docAccount[uid] && docAccount[uid].online) {

                        const loginedDate = new Date(docAccount[uid].online * 1000);
                        topExperts[uid]["loginedDate"] = loginedDate;
                    }
                    const points = session_tutor + parseFloat(topExperts[uid]["review"]);

                    if (topExperts[uid]["loginedDate"]) {

                        const today = new Date();
                        topExperts[uid]["loginedDate"] = calcDate(today, new Date(topExperts[uid]["loginedDate"]));
                    }
                    topExperts[uid]["points"] = points;

                } else {
                    delete category_data[uid];
                }
            });
            const sortedArray: any = [];

            Object.keys(topExperts).forEach(u_id => {

                sortedArray.push({
                    uid: u_id, points: topExperts[u_id].points,
                    day: topExperts[u_id].loginedDate !== undefined ? topExperts[u_id].loginedDate : "1000"
                });
            });
            sortedArray.sort(function (one: any, two: any) {

                if (parseInt(one.points) === parseInt(two.points)) {
                    return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
                }
                return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
            });
            topExperts = sortedArray.splice(0, 15);

            //
            for (const i in topExperts) {
                topExperts[i].rank = parseInt(i);
            }
            subcategories_topExperts.push({
                category_name: category_name,
                count: Object.keys(topExperts).length,
                data: topExperts
            });
        });
        //Top 100 Rising Talents: 
        Object.keys(docTutor_info).forEach(uid => {

            let session_tutor = 0;
            docTutor_info[uid]["review"] = 0;

            if (docReviews[uid] && docReviews[uid].learner) {

                let all_review = 0;

                Object.keys(docReviews[uid].learner).forEach(review => {

                    all_review += docReviews[uid].learner[review].r;
                    session_tutor++;
                });
                if (session_tutor > 0)
                    docTutor_info[uid]["review"] = all_review / session_tutor;
            }
            //
            if (docAccount[uid] && docAccount[uid].init) {

                const registerDate = new Date(docAccount[uid].init * 1000);
                docTutor_info[uid]["registerDate"] = registerDate;
            }
            const points = session_tutor + parseFloat(docTutor_info[uid]["review"]);

            if (docTutor_info[uid]["registerDate"]) {

                const today = new Date();
                docTutor_info[uid]["registerDate"] = calcDate(today, new Date(docTutor_info[uid]["registerDate"]));
            }
            docTutor_info[uid]["points"] = points;
        });
        const sortedArray_old: any = [];
        const sortedArray_recent: any = [];

        Object.keys(docTutor_info).forEach(u_id => {

            if (docTutor_info[u_id].registerDate !== null
                && parseInt(docTutor_info[u_id].registerDate) < 90)

                sortedArray_recent.push({
                    uid: u_id, points: docTutor_info[u_id].points,
                    day: docTutor_info[u_id].registerDate !== undefined ? docTutor_info[u_id].registerDate : "1000"
                });

            else sortedArray_old.push({
                uid: u_id, points: docTutor_info[u_id].points,
                day: docTutor_info[u_id].registerDate !== undefined ? docTutor_info[u_id].registerDate : "1000"
            });
        });
        sortedArray_recent.sort(function (one: any, two: any) {

            if (parseInt(one.points) === parseInt(two.points)) {
                return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
            }
            return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
        });
        sortedArray_old.sort(function (one: any, two: any) {

            if (parseInt(one.points) === parseInt(two.points)) {
                return parseInt(one.day) < parseInt(two.day) ? -1 : 1;
            }
            return parseInt(one.points) > parseInt(two.points) ? -1 : 1;
        });
        docTutor_info = sortedArray_recent;

        for (const i in docTutor_info) {
            docTutor_info[i].rank = parseInt(i);
        }
        for (const i in sortedArray_old) {

            docTutor_info.push({
                uid: sortedArray_old[i].uid,
                points: sortedArray_old[i].points,
                day: sortedArray_old[i].day,
                rank: docTutor_info.length
            });
        }
        //- Set Top Tutors in Ea. Cat. & Subcat. ~ (Main Discover):
        await db.ref("toptutor_sort").child("categories").set(categories);
        await db.ref("toptutor_sort").child("subcategories").set(subcategories);

        //- Set Rising Talents ~ In Main, Cat. & Subcat. (Discover): 
        await db.ref("toptutor_sort").child("categories_risingTalents").set(categories_risingTalents);
        await db.ref("toptutor_sort").child("subcategories_risingTalents").set(subcategories_risingTalents);

        //- Set Top Rising Talents ~ In Main, Cat. & Subcat. (Discover): 
        await db.ref("toptutor_sort").child("risingTalents").set({ data: docTutor_info.splice(0, 100) });

        //- Set Top Top Experts ~ Only In Category & Subcategory (Discover): 
        await db.ref("toptutor_sort").child("categories_topExperts").set(categories_topExperts);
        await db.ref("toptutor_sort").child("subcategories_topExperts").set(subcategories_topExperts);
    }
    catch (e) {
        console.log("error occured : " + e);
    }
});
//Delete Expired QuickRequest Data:
exports.deleteExpiredQRDataV2 = functions.pubsub.schedule("0 5 * * *").onRun(async (context) => {

    const promises: unknown[] = [];

    try {

        //
        const refQuickrequests = await db.ref("/quickRequests").once("value");
        const refQuickrequestsCategories = await db.ref("/quickRequestsCategories").once("value");
        const refQuickrequestsSubcategories = await db.ref("/quickRequestSubcategories").once("value");
        //
        const refQuickrequestsSubjects = await db.ref("/quickRequestsSubjects").once("value");
        const refQuickrequestsMetaData = await db.ref("/quickRequestsMetaData").once("value");

        //
        const categories = refQuickrequestsCategories.val();
        const subcategories = refQuickrequestsSubcategories.val();
        const subjects = refQuickrequestsSubjects.val();

        //
        const requests = refQuickrequests.val();
        const metaData = refQuickrequestsMetaData.val();

        //
        for (const key in requests) {

            const request = new QuickRequestModel(requests[key]);
            let expired = false;

            //
            if ((request.expiration.valueOf() + 3600000) < new Date().valueOf()) {
                expired = true;
            }
            //
            if (request.expired || expired) {
                //delete from quickRequests table:
                promises.push(db.ref(`/quickRequests/${key}`).remove());

                // Delete from quickRequestsCategories table:
                for (const category in categories) {

                    const ref = await db.ref(`/quickRequestsCategories/${category}/${key}`).once("value");

                    if (ref.exists()) {
                        promises.push(db.ref(`/quickRequestsCategories/${category}/${key}`).remove());
                    }
                }

                //Delete from quickRequestSubcategories table:
                for (const subcategory in subcategories) {

                    const ref = await db.ref(`/quickRequestSubcategories/${subcategory}/${key}`).once("value");

                    if (ref.exists()) {
                        promises.push(db.ref(`/quickRequestSubcategories/${subcategory}/${key}`).remove());
                    }
                }

                //Delete from quickRequestsSubjects table:
                for (const subject in subjects) {

                    const ref = await db.ref(`/quickRequestsSubjects/${subject}/${key}`).once("value");

                    if (ref.exists()) {
                        promises.push(db.ref(`/quickRequestsSubjects/${subject}/${key}`).remove());
                    }
                }
                //MARK: - TODO: Fix _
                //Delete from quickrequestsMetaData table:
                for (const _ in metaData) {

                    const ref = await db.ref(`/quickRequestsMetaData/${request.senderId}/${key}`).once("value");

                    if (ref.exists()) {
                        promises.push(db.ref(`/quickRequestsMetaData/${request.senderId}/${key}`).remove());
                    }
                }
            }
        }
    } catch (error) {
        console.error(error);
    }
    console.log("Expired quickrequests:" + promises.length);
    return Promise.all(promises);
});
//Update Connections Node (Version 2):
exports.updateConnectionsNodeV2 = functions.database.ref("/account/{uid}/online").onWrite(async (change, context) => {

    //Set promises & og value:
    const promises: unknown[] = [];

    //
    const uid = context.params.uid;

    //
    const beforeData = change.before.val(); // before the write
    const afterData = change.after.val(); // data after the write
   
    try {
        
        const afterDate = new Date(afterData); 
        const beforeDate = new Date(beforeData);
        const cameOnline = await db.ref(`/account/${uid}/online`).once("value");

        ///
        if (cameOnline.exists() && (afterDate > beforeDate)){

            const userToUpdateAtConnectionNode = await db.ref(`/connections/${uid}`).once("value");
           
            if (userToUpdateAtConnectionNode.exists()) {
                return; 

            } else {
                await db.ref("/connections").set(uid);
            }
        }
    //Errors:
    } catch (e) {
        console.error(e);
    }
    //Return:
    return Promise.all(promises);
});
