
// FILE: src > rest > index.ts.

// PURPOSE: Init Custom Rest APIs. 

// CREATED ON: 05/23/2019 | LAST UPDATED: 05/27/2022. 

// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.

// Set resources:
import * as express from "express";
import * as admin from "firebase-admin";

/// Tutor Sort Key & MGMT, Postman (Backend) Key:
const apikey = "123_MHYU798HGY_HUGTHJLKhjkl5678GHK"; 
const backend_newAPIkey = "f923fTjBv20449t20Vv9vU72"; 

// Set user account models: 
import { AccountExportField } from "../enumerations";
import { AccountModel, TutorModel } from "../models";

// Set Firebase Database:
const db = admin.database();

// Export Account Data (Custom Postman API):
export async function exportAccountData(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    const fields = req.query.fields?.toString(); 

    if (undefined === fields || null === fields || 0 === fields.length) {
        return res.status(400).send("Not found fields parameter.");
    }
    const cols = fields.split(",").filter(col => {
        return 0 < col.length;
   
    }).map(col => {
        return col.trim();
    });
    let csv = "No,";

    for (const col of cols) {
        csv += `${col[0].toUpperCase() + col.substring(1).toLowerCase()},`;
    }
    csv = `${csv.slice(0, -1)}\n`;

    try {

        const refAccounts = await db.ref("/account").once("value");
        const dicAccounts = refAccounts.val();

        let index = 1;

        for (const accountId in dicAccounts) {
            if (!dicAccounts.prototype.hasOwnProperty.call(accountId)) {
                continue;
            }
            const objAccount = new AccountModel(accountId, dicAccounts[accountId]);
            csv += `${index++},`;

            for (const col of cols) {
                switch (col.toLowerCase()) { 
                    case AccountExportField.email: 
                        
                        if (undefined === objAccount.email || null === objAccount.email) { 
                            csv += ","; 
                        } else { 
                            csv += `${objAccount.email},`; 
                        } 
                        break;

                    case AccountExportField.phone:

                        if (undefined === objAccount.phone || null === objAccount.phone) {
                            csv += ",";
                        
                        } else {
                            csv += `${objAccount.phone},`;
                        }
                        break;

                    case AccountExportField.birthday:

                        if (undefined === objAccount.birthday || null === objAccount.birthday) {
                            csv += ",";

                        } else {
                            csv += `${objAccount.birthday},`;
                        }
                        break;

                    case AccountExportField.age:

                        if (undefined === objAccount.age || null === objAccount.age) {
                            csv += ",";
                        
                        } else {
                            csv += `${objAccount.age},`;
                        }
                        break;

                    default:
                        break;
                }
            }
            csv = `${csv.slice(0, -1)}\n`;
        }
        res.setHeader("Content-disposition", "attachment; filename=quick-tutor.csv");
        res.set("Content-Type", "text/csv");

        return res.status(200).send(csv);

    } catch (e) {
        return res.status(500).send(e);
    }
}
// MARK - Tutor Sort APIs: 
export async function getTutorsByCategory(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== apikey) {
        return res.status(300).send("can't get apikey, failed");
    }
    const refCategories = await db.ref("toptutor_sort").child("categories").once("value");
    const docCategories = refCategories.val();

    if (req.query.category && req.query.category !== "") {

        let category_id = "";

        Object.keys(docCategories).forEach(id => {

            if (docCategories[id].category_name === req.query.category) {
                category_id = id;
            }
        });
        //if the category_id value is not an empty string send the subcategory data.
        if (category_id !== "") return res.status(200).send(docCategories[category_id]);
        return res.status(300).send("category name is incorrect");

    } else {
        return res.status(200).send(docCategories);
    }
}
export async function getTutorsBySubCategory(req: express.Request, res: express.Response) {

    //
    if (!req.query.apikey || req.query.apikey !== apikey) {
        return res.status(300).send("can't get apikey, failed");
    }
    //
    const refCategories = await db.ref("toptutor_sort").child("subcategories").once("value");
    const docCategories = refCategories.val();

    //
    if (req.query.category && req.query.category !== "") {

        let category_id = "";

        Object.keys(docCategories).forEach(id => {

            if (docCategories[id].category_name === req.query.category) {
                category_id = id;
            }
        });
        if (category_id !== "") return res.status(200).send(docCategories[category_id]);
        return res.status(300).send("subcategory name is incorrect");

    } else {
        return res.status(200).send(docCategories);
    }
}
export async function getTutorsRisingTalents(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== apikey) {
        return res.status(300).send("can't get apikey, failed");
    }
    if (req.query.subcategory && req.query.subcategory !== "") {

        const refSubCategories = await db.ref("toptutor_sort").child("subcategories_risingTalents").once("value");
        const docSubCategories = refSubCategories.val();
        let subcategory_id = "";

        Object.keys(docSubCategories).forEach(id => {

            if (docSubCategories[id].category_name === req.query.subcategory) {
                subcategory_id = id;
            }
        });
        if (subcategory_id !== "") return res.status(200).send(docSubCategories[subcategory_id]);
        return res.status(300).send("subcategory name is incorrect");
    }
    else if (req.query.category && req.query.category !== "") {

        //
        const refCategories = await db.ref("toptutor_sort").child("categories_risingTalents").once("value");
        const docCategories = refCategories.val();

        let category_id = "";

        Object.keys(docCategories).forEach(id => {

            if (docCategories[id].category_name === req.query.category) {
                category_id = id;
            }
        });

        //
        if (category_id !== "") return res.status(200).send(docCategories[category_id]);
        return res.status(300).send("category name is incorrect");

    } else {
        const risingTalentsRef = await db.ref("toptutor_sort").child("risingTalents").once("value");
        const docRisingTalents = risingTalentsRef.val();
        return res.status(200).send(docRisingTalents);
    }
}
export async function getTopExperts(req: express.Request, res: express.Response) {

    //
    if (!req.query.apikey || req.query.apikey !== apikey) {
        return res.status(300).send("can't get apikey, failed");
    }

    //
    if (req.query.subcategory && req.query.subcategory !== "") {
        const refSubCategories = await db.ref("toptutor_sort").child("subcategories_topExperts").once("value");
        const docSubCategories = refSubCategories.val();

        let subcategory_id = "";

        //
        Object.keys(docSubCategories).forEach(id => {

            //
            if (docSubCategories[id].category_name === req.query.subcategory) {
                subcategory_id = id;
            }
        });
        if (subcategory_id !== "") return res.status(200).send(docSubCategories[subcategory_id]);
        return res.status(300).send("subcategory name is incorrect");
    }
    //
    else if (req.query.category && req.query.category !== "") {

        const refCategories = await db.ref("toptutor_sort").child("categories_topExperts").once("value");
        const docCategories = refCategories.val();

        let category_id = "";

        //
        Object.keys(docCategories).forEach(id => {

            if (docCategories[id].category_name === req.query.category) {
                category_id = id;
            }
        });
        //
        if (category_id !== "") return res.status(200).send(docCategories[category_id]);
        return res.status(300).send("category name is incorrect");

    } else {
        return res.status(300).send("params incorrect");
    }
}
//MARK: - MGMT APIs:
export async function createReviews(req: express.Request, res: express.Response) {

    //
    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    const aryReviewData = req.body.data;
    console.log("Review Data =>", aryReviewData);

    if (undefined === aryReviewData || null === aryReviewData || 0 === aryReviewData.length) {
        return res.status(400).send("No review data");
    }
    try {

        const promises: unknown[] = [];
        for (const review of aryReviewData) {

            //Find learner with phone number - for purposes of adding review by phone number or email: 
            let docAccount = await db.ref("account").orderByChild("phn").equalTo(review.learner).limitToFirst(1).once("value");

            if (!docAccount.exists()) {

                //Check & ensure this User's Email is the referencing account's email:
                docAccount = await db.ref("account").orderByChild("em").equalTo(review.learner).limitToFirst(1).once("value");

                //If above = true, carry on :)
                if (!docAccount.exists()) continue;
            }
            const dicAccounts = docAccount.val();
            const aryAccountIds = Object.keys(dicAccounts);

            if (0 === aryAccountIds.length) continue;

            const learnerId = aryAccountIds[0];
            console.log("Learner Id =>", learnerId);
           
            const docLearner = await db.ref("student-info").child(learnerId).once("value");
            const objLearner = docLearner.val();
            
            console.log("Learner =>", objLearner);

            //Fetch Tutor w/Name: 
            const docTutors = await db.ref("tutor-info").orderByChild("usr").equalTo(review.tutor.toLowerCase()).limitToFirst(1).once("value");

            if (!docTutors.exists()) continue;

            const dicTutors = docTutors.val();
            const aryTutorIds = Object.keys(dicTutors);

            if (0 === aryTutorIds.length) continue;

            const tutorId = aryTutorIds[0];
            console.log("Tutor Id =>", tutorId);

            const docTutor = await db.ref("tutor-info").child(tutorId).once("value");

            const objTutor = docTutor.val();
            console.log("Tutor =>", objTutor);

            //Create Learner Review:
            const learnerReviewData = {
                nm: objLearner.nm,
                m: review.review.learner,
                r: review.star,
                sbj: review.subject,
                uid: learnerId,
                dte: new Date(review.date).getTime() / 1000
            };
            promises.push(db.ref("review").child(tutorId).child("learner").push(learnerReviewData));

            //Update Session Count: 
            promises.push(db.ref("tutor-info").child(`${tutorId}/nos`).transaction(nos => {
                return (nos || 0) + 1;
            }));
            //Create Tutor Review: 
            const tutorReviewData = {
                nm: objTutor.nm,
                m: review.review.tutor,
                r: review.star,
                sbj: review.subject,
                uid: tutorId,
                dte: new Date(review.date).getTime() / 1000
            };
            promises.push(db.ref("review").child(learnerId).child("tutor").push(tutorReviewData));

            //Update Session Count:
            promises.push(db.ref("student-info").child(`${learnerId}/nos`).transaction(nos => {
                return (nos || 0) + 1;
            }));
        }
        Promise.all(promises).then(() => console.log("Completed to update reviews")).catch(err => console.error(err));
        return res.status(200).send("Updating reviews...\nYou will see all updated reviews on app in a few minutes.");

        //Errors:
    } catch (e) {
        return res.status(500).send(e);
    }
}
export async function updateTutorReviews(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    try {
        
        const docTutors = await db.ref("tutor-info").once("value");

        //Fetch All Reviews: 
        const refReviews = await db.ref("review").once("value");
        const docReviews = refReviews.val();

        const promises: unknown[] = [];
        Object.keys(docTutors.val()).forEach(tutorId => {

            if (docReviews.prototype.hasOwnProperty.call(tutorId) && docReviews[tutorId].learner) {

                const tutorReviews = docReviews[tutorId].learner;

                let ratings = 0;
                let ratingCount = 0;

                Object.keys(tutorReviews).forEach(reviewId => {

                    if (tutorReviews.prototype.hasOwnProperty.call(reviewId) && tutorReviews[reviewId].r) {
                        ratings += tutorReviews[reviewId].r;
                        ratingCount += 1;
                    }
                });
                if (0 < ratingCount) {
                    ratings /= ratingCount;
                }
                promises.push(db.ref("tutor-info").child(tutorId).update({
                    tr: parseFloat(ratings.toFixed(1)),
                    nos: ratingCount
                }));

            } else {
                promises.push(db.ref("tutor-info").child(tutorId).update({
                    tr: 0,
                    nos: 0
                }));
            }
        });
        Promise.all(promises).then(() => console.log("Updated all reviews.")).catch(err => console.error(err));
        return res.status(200).send("Updating reviews...\nYou will see results on app in a few minutes.");

    //Errors:
    } catch (e) {
        return res.status(500).send(e);
    }
}
export async function updateLearnerReviews(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    try { 
        const promises: unknown[] = [];
        const docLearners = await db.ref("student-info").once("value");

        //Fetch All Reviews: 
        const refReviews = await db.ref("review").once("value");
        const docReviews = refReviews.val();

        //
        Object.keys(docLearners.val()).forEach(learnerId => {

            //
            if (docReviews.prototype.hasOwnProperty.call(learnerId) && docReviews[learnerId].tutor) {
                
                const learnerReviews = docReviews[learnerId].tutor;

                let ratings = 0;
                let ratingCount = 0;

                Object.keys(learnerReviews).forEach(reviewId => {

                    if (learnerReviews.prototype.hasOwnProperty.call(reviewId) && learnerReviews[reviewId].r) {
                        ratings += learnerReviews[reviewId].r;
                        ratingCount += 1;
                    }
                });
                if (0 < ratingCount) {
                    ratings /= ratingCount;
                }
                promises.push(db.ref("student-info").child(learnerId).update({
                    r: parseFloat(ratings.toFixed(1)),
                    nos: ratingCount
                }));
            } else {
                promises.push(db.ref("student-info").child(learnerId).update({
                    r: 0,
                    nos: 0
                }));
            }
        });
        Promise.all(promises).then(() => console.log("Updated all reviews.")).catch(err => console.error(err));
        return res.status(200).send("Updating reviews...\nYou will see results on app in a few minutes.");
    } 
    catch (e) {
        return res.status(500).send(e);
    }
}
export async function updateTutorSubjects(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    //
    try {

        //
        const promises: unknown[] = [];

        //
        const docTutors = await db.ref("tutor-info").once("value");
        const tutors = docTutors.val();
       
        //
        for (const tutorId in tutors) {

            //
            if (!tutors.prototype.hasOwnProperty.call(tutorId)) continue;

            const objTutor = new TutorModel(tutorId, tutors[tutorId]);

            for (const subject of objTutor.subjects) {
                promises.push(db.ref("subjects").child(subject).child(tutorId).set(1));
            }
        }
        //
        Promise.all(promises).then(() => console.log("Updated all tutors subjects")).catch(err => console.error(err));
        return res.status(200).send("Updating subjects...\nYou will see all updated subjects on app in a few minutes.");

    } catch (e) {
        return res.status(500).send(e);
    }
}

//Version 2.5: 

// Export Account Data (Custom Postman API):
export async function exportAccountDataV2(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    const fields = req.query.fields?.toString(); 

    //
    if (undefined === fields || null === fields || 0 === fields.length) {
        return res.status(400).send("Not found fields parameter.");
    }
    //
    const cols = fields.split(",").filter(col => {
        return 0 < col.length;
   
    }).map(col => {
        return col.trim();
    });

    //Headers:
    let csv = "No,";

    for (const col of cols) {
        csv += `${col[0].toUpperCase() + col.substring(1).toLowerCase()},`;
    }
    csv = `${csv.slice(0, -1)}\n`;

    //Fields:
    try {

        const refAccounts = await db.ref("/account").once("value");
        const dicAccounts = refAccounts.val();

        let index = 1;

        for (const accountId in dicAccounts) {

            if (!dicAccounts.prototype.hasOwnProperty.call(accountId)) {
                continue;
            }
            //
            const objAccount = new AccountModel(accountId, dicAccounts[accountId]);
            csv += `${index++},`;

            for (const col of cols) {

                switch (col.toLowerCase()) { 
                   
                    case AccountExportField.email: 
                        
                        if (undefined === objAccount.email || null === objAccount.email) { 
                            csv += ","; 
                        
                        } else { 
                            csv += `${objAccount.email},`; 
                        } 
                        break;

                    case AccountExportField.phone:

                        if (undefined === objAccount.phone || null === objAccount.phone) {
                            csv += ",";
                        
                        } else {
                            csv += `${objAccount.phone},`;
                        }
                        break;

                    case AccountExportField.birthday:

                        if (undefined === objAccount.birthday || null === objAccount.birthday) {
                            csv += ",";

                        } else {
                            csv += `${objAccount.birthday},`;
                        }
                        break;

                    case AccountExportField.age:

                        if (undefined === objAccount.age || null === objAccount.age) {
                            csv += ",";
                        
                        } else {
                            csv += `${objAccount.age},`;
                        }
                        break;

                    default:
                        break;
                }
            }
            csv = `${csv.slice(0, -1)}\n`;
        }
        res.setHeader("Content-disposition", "attachment; filename=quick-tutor.csv");
        res.set("Content-Type", "text/csv");

        return res.status(200).send(csv);

    } catch (e) {
        return res.status(500).send(e);
    }
}
// MARK - Tutor Sort APIs: 
export async function getTutorsByCategoryV2(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== apikey) {
        return res.status(300).send("can't get apikey, failed");
    }
    const refCategories = await db.ref("toptutor_sort").child("categories").once("value");
    const docCategories = refCategories.val();

    if (req.query.category && req.query.category !== "") {

        let category_id = "";

        Object.keys(docCategories).forEach(id => {

            if (docCategories[id].category_name === req.query.category) {
                category_id = id;
            }
        });
        //if the category_id value is not an empty string send the subcategory data.
        if (category_id !== "") return res.status(200).send(docCategories[category_id]);
        return res.status(300).send("category name is incorrect");

    } else {
        return res.status(200).send(docCategories);
    }
}
export async function getTutorsBySubCategoryV2(req: express.Request, res: express.Response) {

    //
    if (!req.query.apikey || req.query.apikey !== apikey) {
        return res.status(300).send("can't get apikey, failed");
    }
    //
    const refCategories = await db.ref("toptutor_sort").child("subcategories").once("value");
    const docCategories = refCategories.val();

    //
    if (req.query.category && req.query.category !== "") {

        let category_id = "";

        Object.keys(docCategories).forEach(id => {

            if (docCategories[id].category_name === req.query.category) {
                category_id = id;
            }
        });
        if (category_id !== "") return res.status(200).send(docCategories[category_id]);
        return res.status(300).send("subcategory name is incorrect");

    } else {
        return res.status(200).send(docCategories);
    }
}
export async function getTutorsRisingTalentsV2(req: express.Request, res: express.Response) {

    //
    if (!req.query.apikey || req.query.apikey !== apikey) {
        return res.status(300).send("can't get apikey, failed");
    }
    if (req.query.subcategory && req.query.subcategory !== "") {

        const refSubCategories = await db.ref("toptutor_sort").child("subcategories_risingTalents").once("value");
        const docSubCategories = refSubCategories.val();
        let subcategory_id = "";

        Object.keys(docSubCategories).forEach(id => {

            if (docSubCategories[id].category_name === req.query.subcategory) {
                subcategory_id = id;
            }
        });
        if (subcategory_id !== "") return res.status(200).send(docSubCategories[subcategory_id]);
        return res.status(300).send("subcategory name is incorrect");
    }
    else if (req.query.category && req.query.category !== "") {

        //
        const refCategories = await db.ref("toptutor_sort").child("categories_risingTalents").once("value");
        const docCategories = refCategories.val();

        let category_id = "";

        Object.keys(docCategories).forEach(id => {

            if (docCategories[id].category_name === req.query.category) {
                category_id = id;
            }
        });

        //
        if (category_id !== "") return res.status(200).send(docCategories[category_id]);
        return res.status(300).send("category name is incorrect");

    } else {
        const risingTalentsRef = await db.ref("toptutor_sort").child("risingTalents").once("value");
        const docRisingTalents = risingTalentsRef.val();
        return res.status(200).send(docRisingTalents);
    }
}
export async function getTopExpertsV2(req: express.Request, res: express.Response) {

    //
    if (!req.query.apikey || req.query.apikey !== apikey) {
        return res.status(300).send("can't get apikey, failed");
    }

    //
    if (req.query.subcategory && req.query.subcategory !== "") {
        const refSubCategories = await db.ref("toptutor_sort").child("subcategories_topExperts").once("value");
        const docSubCategories = refSubCategories.val();

        let subcategory_id = "";

        //
        Object.keys(docSubCategories).forEach(id => {

            //
            if (docSubCategories[id].category_name === req.query.subcategory) {
                subcategory_id = id;
            }
        });
        if (subcategory_id !== "") return res.status(200).send(docSubCategories[subcategory_id]);
        return res.status(300).send("subcategory name is incorrect");
    }
    //
    else if (req.query.category && req.query.category !== "") {

        const refCategories = await db.ref("toptutor_sort").child("categories_topExperts").once("value");
        const docCategories = refCategories.val();

        let category_id = "";

        //
        Object.keys(docCategories).forEach(id => {

            if (docCategories[id].category_name === req.query.category) {
                category_id = id;
            }
        });
        //
        if (category_id !== "") return res.status(200).send(docCategories[category_id]);
        return res.status(300).send("category name is incorrect");

    } else {
        return res.status(300).send("params incorrect");
    }
}
//MARK: - MGMT APIs:
export async function createReviewsV2(req: express.Request, res: express.Response) {

    //
    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    const aryReviewData = req.body.data;
    console.log("Review Data =>", aryReviewData);

    //
    if (undefined === aryReviewData || null === aryReviewData || 0 === aryReviewData.length) {
        return res.status(400).send("No review data");
    }

    try {

        const promises: unknown[] = [];
        for (const review of aryReviewData) {

            //Find learner with phone number - for purposes of adding review by phone number or email: 
            let docAccount = await db.ref("account").orderByChild("phn").equalTo(review.learner).limitToFirst(1).once("value");

            if (!docAccount.exists()) {

                //Check & ensure this User's Email is the referencing account's email:
                docAccount = await db.ref("account").orderByChild("em").equalTo(review.learner).limitToFirst(1).once("value");

                //If above = true, carry on :)
                if (!docAccount.exists()) continue;
            }

            const dicAccounts = docAccount.val();
            const aryAccountIds = Object.keys(dicAccounts);

            if (0 === aryAccountIds.length) continue;

            const learnerId = aryAccountIds[0];
            console.log("Learner Id =>", learnerId);
           
            const docLearner = await db.ref("student-info").child(learnerId).once("value");
            const objLearner = docLearner.val();
            
            console.log("Learner =>", objLearner);

            //Fetch Tutor w/Name: 
            const docTutors = await db.ref("tutor-info").orderByChild("usr").equalTo(review.tutor.toLowerCase()).limitToFirst(1).once("value");

            if (!docTutors.exists()) continue;

            const dicTutors = docTutors.val();
            const aryTutorIds = Object.keys(dicTutors);

            if (0 === aryTutorIds.length) continue;

            const tutorId = aryTutorIds[0];
            console.log("Tutor Id =>", tutorId);

            const docTutor = await db.ref("tutor-info").child(tutorId).once("value");

            const objTutor = docTutor.val();
            console.log("Tutor =>", objTutor);

            //Create Learner Review:
            const learnerReviewData = {
                nm: objLearner.nm,
                m: review.review.learner,
                r: review.star,
                sbj: review.subject,
                uid: learnerId,
                dte: new Date(review.date).getTime() / 1000
            };
            promises.push(db.ref("review").child(tutorId).child("learner").push(learnerReviewData));

            //Update Session Count: 
            promises.push(db.ref("tutor-info").child(`${tutorId}/nos`).transaction(nos => {
                return (nos || 0) + 1;
            }));
            //Create Tutor Review: 
            const tutorReviewData = {
                nm: objTutor.nm,
                m: review.review.tutor,
                r: review.star,
                sbj: review.subject,
                uid: tutorId,
                dte: new Date(review.date).getTime() / 1000
            };
            promises.push(db.ref("review").child(learnerId).child("tutor").push(tutorReviewData));

            //Update Session Count:
            promises.push(db.ref("student-info").child(`${learnerId}/nos`).transaction(nos => {
                return (nos || 0) + 1;
            }));
        }
        Promise.all(promises).then(() => console.log("Completed to update reviews")).catch(err => console.error(err));
        return res.status(200).send("Updating reviews...\nYou will see all updated reviews on app in a few minutes.");

        //Errors:
    } catch (e) {
        return res.status(500).send(e);
    }
}
export async function updateTutorReviewsV2(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
    //
        return res.status(300).send("can't get apikey, failed");
    }

    //
    try {
        
        const docTutors = await db.ref("tutor-info").once("value");

        //Fetch All Reviews: 
        const refReviews = await db.ref("review").once("value");
        const docReviews = refReviews.val();

        const promises: unknown[] = [];
        Object.keys(docTutors.val()).forEach(tutorId => {

            //
            if (docReviews.prototype.hasOwnProperty.call(tutorId) && docReviews[tutorId].learner) {

                const tutorReviews = docReviews[tutorId].learner;

                let ratings = 0;
                let ratingCount = 0;

                Object.keys(tutorReviews).forEach(reviewId => {

                    if (tutorReviews.prototype.hasOwnProperty.call(reviewId) && tutorReviews[reviewId].r) {
                        ratings += tutorReviews[reviewId].r;
                        ratingCount += 1;
                    }
                });
                if (0 < ratingCount) {
                    ratings /= ratingCount;
                }
                promises.push(db.ref("tutor-info").child(tutorId).update({
                    tr: parseFloat(ratings.toFixed(1)),
                    nos: ratingCount
                }));

            } else {
                promises.push(db.ref("tutor-info").child(tutorId).update({
                    tr: 0,
                    nos: 0
                }));
            }
        });
        //
        Promise.all(promises).then(() => console.log("Updated all reviews.")).catch(err => console.error(err));
        return res.status(200).send("Updating reviews...\nYou will see results on app in a few minutes.");

    //Errors:
    } catch (e) {
        return res.status(500).send(e);
    }
}
export async function updateLearnerReviewsV2(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    try { 
        
        const promises: unknown[] = [];
        const docLearners = await db.ref("student-info").once("value");

        //Fetch All Reviews: 
        const refReviews = await db.ref("review").once("value");
        const docReviews = refReviews.val();

        //
        Object.keys(docLearners.val()).forEach(learnerId => {

            //
            if (docReviews.prototype.hasOwnProperty.call(learnerId) && docReviews[learnerId].tutor) {
                
                const learnerReviews = docReviews[learnerId].tutor;

                let ratings = 0;
                let ratingCount = 0;

                Object.keys(learnerReviews).forEach(reviewId => {

                    if (learnerReviews.prototype.hasOwnProperty.call(reviewId) && learnerReviews[reviewId].r) {
                        ratings += learnerReviews[reviewId].r;
                        ratingCount += 1;
                    }
                });
                if (0 < ratingCount) {
                    ratings /= ratingCount;
                }
                promises.push(db.ref("student-info").child(learnerId).update({
                    r: parseFloat(ratings.toFixed(1)),
                    nos: ratingCount
                }));
            } else {
                promises.push(db.ref("student-info").child(learnerId).update({
                    r: 0,
                    nos: 0
                }));
            }
        });

        Promise.all(promises).then(() => console.log("Updated all reviews.")).catch(err => console.error(err));

        return res.status(200).send("Updating reviews...\nYou will see results on app in a few minutes.");

    //Errors:
    } catch (e) {
        return res.status(500).send(e);
    }
}
export async function updateTutorSubjectsV2(req: express.Request, res: express.Response) {

    if (!req.query.apikey || req.query.apikey !== backend_newAPIkey) {
        return res.status(300).send("can't get apikey, failed");
    }
    //
    try {

        //
        const promises: unknown[] = [];

        //
        const docTutors = await db.ref("tutor-info").once("value");
        const tutors = docTutors.val();
       
        //
        for (const tutorId in tutors) {

            //
            if (!tutors.prototype.hasOwnProperty.call(tutorId)) continue;

            const objTutor = new TutorModel(tutorId, tutors[tutorId]);

            for (const subject of objTutor.subjects) {
                promises.push(db.ref("subjects").child(subject).child(tutorId).set(1));
            }
        }
        //
        Promise.all(promises).then(() => console.log("Updated all tutors subjects")).catch(err => console.error(err));
        return res.status(200).send("Updating subjects...\nYou will see all updated subjects on app in a few minutes.");

    } catch (e) {
        return res.status(500).send(e);
    }
}