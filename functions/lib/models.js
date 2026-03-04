"use strict";
// FILE: src > models.ts. 
// PURPOSE: Set main app models for function exec.
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 
// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuickRequestModel = exports.SessionStartModel = exports.MessageModel = exports.TutorModel = exports.StudentModel = exports.AccountModel = exports.SessionModel = exports.ReportModel = void 0;
class ReportModel {
    constructor(reportId, sessionId, data) {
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
exports.ReportModel = ReportModel;
//Set Session Model:
class SessionModel {
    constructor(sessionId, data) {
        this.startTime = new Date();
        this.endTime = new Date();
        this.expiration = new Date();
        this.date = new Date();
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
exports.SessionModel = SessionModel;
//Set Account Model:
class AccountModel {
    constructor(userId, data) {
        this.online = new Date();
        this.init = new Date();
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
exports.AccountModel = AccountModel;
//Set Student Model:
class StudentModel {
    constructor(studentId, data) {
        this.imageUrl = null;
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
exports.StudentModel = StudentModel;
//Set Tutor Model:
class TutorModel {
    constructor(tutorId, data) {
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
        }
        else {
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
exports.TutorModel = TutorModel;
//Set Message Model:
class MessageModel {
    constructor(messageId, data) {
        this.timestamp = new Date();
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
exports.MessageModel = MessageModel;
//Session Start Model:
class SessionStartModel {
    constructor(uid, data) {
        this.uid = uid;
        this.startedBy = data["startedBy"];
        this.startType = data["startType"];
        this.sessionType = data["sessionType"];
    }
}
exports.SessionStartModel = SessionStartModel;
//QuickRequest Model:
class QuickRequestModel {
    constructor(data) {
        this.date = new Date();
        this.endTime = new Date();
        this.expiration = new Date();
        this.startTime = new Date();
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
exports.QuickRequestModel = QuickRequestModel;
//# sourceMappingURL=models.js.map