
// FILE: src > models.ts. 
// PURPOSE: Set main app models for function exec.
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 
// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.

import {
    UserType,
    ReportType, 
    SessionType, 
    SessionStatus
} from "./enumerations";

export class ReportModel {
    name: string;
    email: string;
    reason: string;
    reportId: string;
    reportee: string;
    sessionId: string;
    type: ReportType;
    userType: UserType;
    constructor(reportId: string, sessionId: string, data: any) {
        this.reportId = reportId;
        this.sessionId = sessionId;
        this.email = data["email"];
        this.name = data["name"];
        this.reason = data["reason"];
        this.reportee = data["reportee"];
        this.type = data["type"];
        this.userType = data["userType"];
    }
}

//Set Session Model:
export class SessionModel {
    uid: string;
    senderId: string;
    receiverId: string;
    subject: string;
    type: SessionType;
    startTime: Date = new Date();
    endTime: Date = new Date();
    expiration: Date = new Date();
    date: Date = new Date();
    price: number;
    cost: number;
    status: SessionStatus;
    cancelledById: string;
    runTime: number;

    constructor(sessionId: string, data: any) {
        
        this.uid = sessionId;
        this.senderId = data["senderId"];
        this.receiverId = data["receiverId"];
        this.subject = data["subject"];
        this.type = data["type"];
        
        if (null !== data["startTime"]) {
            this.startTime = new Date(data["startTime"] * 1000);
        }
        if (null !== data["endTime"]) {
            this.endTime = new Date(data["endTime"] * 1000);
        }
        if (null !== data["expiration"]) {
            this.expiration = new Date(data["expiration"] * 1000);
        }
        if (null !== data["date"]) {
            this.date = new Date(data["date"] * 1000);
        }
        this.price = data["price"];
        this.cost = data["cost"];
        this.status = data["status"];
        this.cancelledById = data["cancelledById"];
        this.runTime = data["runTime"];
    }
}

//Set Account Model:
export class AccountModel {
    uid: string;
    email: string;
    age: number;
    birthday: string;
    phone: string;
    fcmToken: string;
    online: Date = new Date();
    init: Date = new Date();

    constructor(userId: string, data: any) {
        
        this.uid = userId;
        this.email = data["em"];
        this.age = data["age"];
        this.birthday = data["bd"];
        this.phone = data["phn"];
        this.fcmToken = data["fcmToken"];
        
        if (null !== data["online"]) {
            this.online = new Date(data["online"] * 1000);
        }
        ///bugs here.
        if (null !== data["init"]) {
            this.init = new Date(data["init"] * 1000);
        }
    }
}

//Set Student Model:
export class StudentModel {
    uid: string;
    customerId: string;
    name: string;
    imageUrl: string | null = null;
    school: string;
    rating: number;

    constructor(studentId: string, data: any) {
       
        this.uid = studentId;
        this.customerId = data["cus"];
        this.name = data["nm"];
        const images = data["img"];
       
        if (null !== images 
        && images.prototype.hasOwnProperty.call("image1")) {

            this.imageUrl = images["image1"];
        }
        this.school = data["sch"];
        this.rating = data["r"];
    }
}

//Set Tutor Model:
export class TutorModel {
    uid: string;
    accountId: string;
    username: string;
    name: string;
    profilePicUrl: string;
    region: string;
    policy: string;
    topSubject: string;
    featuredSubject: string;
    subjects: string[];
    price: number;
    secondsTaught: number;
    distance: number;
    preference: number;
    tNumSessions: number;
    tRating: number;
    earnings: number;

    constructor(tutorId: string, data: any) {
        
        this.uid = tutorId;
        this.accountId = data["act"];
        this.username = data["usr"];
        this.name = data["nm"];
        this.profilePicUrl = data["img"];
        this.region = data["rg"];
        this.policy = data["pol"];
        this.topSubject = data["tp"];
        this.featuredSubject = data["sbj"];
        
        if (data["subjects"]) {
            this.subjects = Object.keys(data["subjects"]);
            
        } else {
            this.subjects = [];
        }
        this.price = data["p"];
        this.secondsTaught = data["hr"];
        this.distance = data["dst"];
        this.preference = data["prf"];
        this.tNumSessions = data["nos"];
        this.tRating = data["tr"];
        this.earnings = data["ern"];
    }
}

//Set Message Model:
export class MessageModel {
    
    uid: string;
    senderId: string;
    receiverId: string;
    connectionRequestId: string;
    sessionRequestId: string;
    text: string;
    receiverAccountType: UserType;
    timestamp: Date = new Date();

    constructor(messageId: string, data: any) {
        
        this.uid = messageId;
        this.senderId = data["senderId"];
        this.receiverId = data["receiverId"];
        this.connectionRequestId = data["connectionRequestId"];
        this.sessionRequestId = data["sessionRequestId"];
        this.text = data["text"];
        this.receiverAccountType = data["receiverAccountType"];
        
        if (null !== data["timestamp"]) {
            this.timestamp = new Date(data["timestamp"] * 1000);
        }
    }
}

//Session Start Model:
export class SessionStartModel {
    
    uid: string;
    startedBy: string;
    startType: string;
    sessionType: string;

    constructor(uid: string, data: any) {
        this.uid = uid;
        this.startedBy = data["startedBy"];
        this.startType = data["startType"];
        this.sessionType = data["sessionType"];
    }
}

//QuickRequest Model:
export class QuickRequestModel {
    uid: string;
    date: Date = new Date();
    duration: number;
    endTime: Date = new Date();
    expiration: Date = new Date();
    expired: boolean;
    maxPrice: number;
    minPrice: number;
    senderId: string;
    startTime: Date = new Date();
    subject: string;
    type: SessionType;

    constructor(data: any) {
        
        this.uid = data["uid"];
        this.date = new Date(data["date"] * 1000);
        this.duration = data["duration"];
        this.endTime = new Date(data["endTime"] * 1000);
        this.expiration = new Date(data["expiration"] * 1000);
        this.expired = data["expired"];
        this.maxPrice = data["maxPrice"];
        this.minPrice = data["minPrice"];
        this.senderId = data["senderId"];
        this.startTime = new Date(data["startTime"] * 1000);
        this.subject = data["subject"];
        this.type = data["type"];
    }
}
