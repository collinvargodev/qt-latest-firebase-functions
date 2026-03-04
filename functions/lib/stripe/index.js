"use strict";
// FILE: src > stripe > index.ts.
// PURPOSE: Handle Stripe API Functions.
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/28/2022. 
// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.
Object.defineProperty(exports, "__esModule", { value: true });
exports.chargeApplePayV2 = exports.chargePaymentV2 = exports.updateCustomerDefaultSourceV2 = exports.deleteCustomerSourceV2 = exports.addSourceToCustomerV2 = exports.getCustomerCardsV2 = exports.removeCustomerV2 = exports.getCustomerWithIdV2 = exports.createCustomerV2 = exports.getAccountBalanceV2 = exports.getAccountTransactionsV2 = exports.createPayoutV2 = exports.updateDefaultExternalAccountV2 = exports.deleteExternalAccountV2 = exports.addExternalAccountV2 = exports.getAllExternalAccountsV2 = exports.removeAccountV2 = exports.getAccountWithIdV2 = exports.createAccountV2 = exports.getTransactionsV2 = exports.chargeApplePay = exports.chargePayment = exports.updateCustomerDefaultSource = exports.deleteCustomerSource = exports.addSourceToCustomer = exports.getCustomerCards = exports.removeCustomer = exports.getCustomerWithId = exports.createCustomer = exports.getAccountBalance = exports.getAccountTransactions = exports.createPayout = exports.updateDefaultExternalAccount = exports.deleteExternalAccount = exports.addExternalAccount = exports.getAllExternalAccounts = exports.removeAccount = exports.getAccountWithId = exports.createAccount = exports.getTransactions = void 0;
// Set Resoures:
const stripe_1 = require("stripe");
const httpRequest = require("request");
const functions = require("firebase-functions");
// Init Stripe 
const currency = "USD";
const stripe = new stripe_1.default(functions.config().stripe.key, {
    apiVersion: "2020-08-27",
    typescript: true,
});
const constants_1 = require("../constants");
//Fetch Transactions:
async function getTransactions(req, res) {
    console.log("Get transactions =>", "/stripes/transactions");
    const options = {
        uri: `${functions.config().stripe.api_uri}/balance/history`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        form: {
            limit: constants_1.STRIPE_TRANSACTIONS_LIMIT
        }
    };
    //Handle HTTP Requests: 
    httpRequest.get(options, function (err, response, body) {
        const result = JSON.parse(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.getTransactions = getTransactions;
//Create a Stripe Account:
async function createAccount(req, res) {
    console.log("Create an account =>", "/stripes/accounts");
    const accToken = req.body.acct_token;
    const bankToken = req.body.bank_token;
    const options = {
        uri: `${functions.config().stripe.api_uri}/accounts`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        form: {
            country: "US",
            type: "custom",
            account_token: accToken,
            external_account: bankToken,
            "requested_capabilities[]": "transfers",
            business_profile: {
                support_url: "https://www.quicktutor.com/",
                url: "https://www.quicktutor.com/"
            }
        }
    };
    httpRequest.post(options, function (err, response, body) {
        const result = JSON.parse(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
    return;
}
exports.createAccount = createAccount;
//Fetch a Stripe Account:
async function getAccountWithId(req, res) {
    const accId = req.params.id;
    console.log("Get an account with id =>", `/stripes/accounts/${accId}`);
    stripe.accounts.retrieve(accId).then((account) => {
        return res.status(200).send(account);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.getAccountWithId = getAccountWithId;
//Remove a Stripe Account:
async function removeAccount(req, res) {
    const accId = req.params.id;
    console.log("Remove an account with id =>", `/stripes/accounts/${accId}`);
    stripe.accounts.del(accId).then((result) => {
        return res.status(200).send({ message: result.deleted });
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.removeAccount = removeAccount;
async function getAllExternalAccounts(req, res) {
    const accId = req.params.id;
    console.log("Get all external accounts with id =>", `/stripes/accounts/${accId}/banks`);
    stripe.accounts.listExternalAccounts(accId, {
        object: "bank_account"
    }).then((bank_accounts) => {
        return res.status(200).send(bank_accounts);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.getAllExternalAccounts = getAllExternalAccounts;
//Add External Account:
async function addExternalAccount(req, res) {
    const accId = req.params.id;
    const externalAccount = req.body.token;
    console.log("Add an external account with Id =>", `/stripes/accounts/${accId}/banks`);
    stripe.accounts.createExternalAccount(accId, {
        external_account: externalAccount
    }).then((bankAcct) => {
        return res.status(200).send(bankAcct);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
    return;
}
exports.addExternalAccount = addExternalAccount;
//Delete a Stripe Connect Account"s Bank:
async function deleteExternalAccount(req, res) {
    const accId = req.params.id;
    const bankId = req.query.bankId.toString();
    console.log("Delete an external account with Id =>", `/stripes/accounts/${accId}/banks`);
    stripe.accounts.deleteExternalAccount(accId, bankId).then(() => {
        return stripe.accounts.listExternalAccounts(accId, {
            object: "bank_account"
        });
    }).then((bank_accounts) => {
        return res.status(200).send(bank_accounts);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
    return;
}
exports.deleteExternalAccount = deleteExternalAccount;
//Update Default Bank for Connect Account:
async function updateDefaultExternalAccount(req, res) {
    const accId = req.params.id;
    const bankId = req.body.bankId;
    console.log("Update default external account with Id =>", `/stripes/accounts/${accId}/banks`);
    stripe.accounts.updateExternalAccount(accId, bankId, {
        default_for_currency: true
    }).then(() => {
        return stripe.accounts.listExternalAccounts(accId, {
            object: "bank_account"
        });
    }).then((bank_accounts) => {
        return res.status(200).send(bank_accounts);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
    return;
}
exports.updateDefaultExternalAccount = updateDefaultExternalAccount;
//Create a Stripe Payout to a Connect Account:
async function createPayout(req, res) {
    const accId = req.params.id;
    console.log("Create a payout of an account with Id =>", `/stripes/accounts/${accId}/payouts`);
    stripe.balance.retrieve({
        stripe_account: accId
    }).then((balance) => {
        return stripe.payouts.create({
            amount: balance.available[0].amount,
            currency: balance.available[0].currency,
            method: "instant"
        }, {
            stripe_account: accId
        });
    }).then((payout) => {
        return res.status(200).send(payout);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.createPayout = createPayout;
//Fetch an Account"s Transactions:
async function getAccountTransactions(req, res) {
    const accId = req.params.id;
    console.log("Get all transactions of an account with Id =>", `/stripes/accounts/${accId}/transactions`);
    const options = {
        uri: `${functions.config().stripe.api_uri}/balance/history`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`,
            "Stripe-Account": accId
        },
        form: {
            limit: constants_1.STRIPE_ACCOUNT_TRANSACTIONS_LIMIT
        }
    };
    //Handle HTTP Requests:
    httpRequest.get(options, function (err, response, body) {
        const result = JSON.parse(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.getAccountTransactions = getAccountTransactions;
//Fetch An Account"s Balance (For Teaching Dashboard):
async function getAccountBalance(req, res) {
    const accId = req.params.id;
    console.log("Get account balance from account Id =>", `/stripes/accounts/${accId}/balance`);
    stripe.balance.retrieve({
        stripe_account: accId
    }).then((balance) => {
        const balance_res = {
            balance: balance.available[0].amount + balance.pending[0].amount,
            transit: balance.available[0].amount,
            future_payout: balance.pending[0].amount
        };
        return res.status(200).send(balance_res);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.getAccountBalance = getAccountBalance;
//Create a Stripe Customer
async function createCustomer(req, res) {
    const phone = req.body.phone;
    const email = req.body.email;
    const description = req.body.description;
    console.log("Create a customer =>", '/stripes/customers');
    console.log("Get account balance from account Id =>", `/stripes/customers/${phone}/${email}/${description}`);
    stripe.customers.create({
        email: email,
        phone: phone,
        description: description
    }).then((customer) => {
        return res.status(200).send(customer);
    }).catch((error) => {
        return res.status(400).send(error);
    });
}
exports.createCustomer = createCustomer;
async function getCustomerWithId(req, res) {
    const customerId = req.params.id;
    console.log("Get a customer with Id =>", `/stripes/customers/${customerId}`);
    const options = {
        uri: `${functions.config().stripe.api_uri}/customers/${customerId}`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        }
    };
    httpRequest.get(options, function (err, response, body) {
        const result = JSON.parse(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.getCustomerWithId = getCustomerWithId;
//Remove a Stripe Customer:
async function removeCustomer(req, res) {
    const customerId = req.params.id;
    console.log("Remove a customer with Id =>", `/stripes/customers/${customerId}`);
    stripe.customers.del(customerId).then((result) => {
        return res.status(200).send({ message: result.deleted });
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.removeCustomer = removeCustomer;
//Fetch a Customer"s Cards:
async function getCustomerCards(req, res) {
    const customerId = req.params.id;
    console.log("Get all cards of a customer with Id =>", `/stripes/customers/${customerId}/cards`);
    const options = {
        uri: `${functions.config().stripe.api_uri}/customers/${customerId}/sources`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        qs: {
            object: "card",
            limit: 100
        }
    };
    httpRequest.get(options, function (err, response, body) {
        const result = JSON.parse(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.getCustomerCards = getCustomerCards;
//Add a Customer"s Card:
async function addSourceToCustomer(req, res) {
    const customerId = req.params.id;
    const token = req.body.token;
    console.log("Add a source to a customer with Id =>", `/stripes/customers/${customerId}/sources`);
    stripe.customers.createSource(customerId, {
        source: token
    }).then((card) => {
        return stripe.customers.update(customerId, {
            default_source: card.id
        });
    }).then(() => {
        return res.status(200).send({ message: "Added your card successfully." });
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
    return;
}
exports.addSourceToCustomer = addSourceToCustomer;
//Delete a Customer"s Card:
function deleteCustomerSource(req, res) {
    const customerId = req.params.id;
    const card = req.query.card.toString();
    console.log("Delete a source of a customer with Id =>", `/stripes/customers/${customerId}/sources`);
    stripe.customers.deleteSource(customerId, card).then(() => {
        return stripe.customers.retrieve(customerId);
    }).then((customer) => {
        return res.status(200).send(customer);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
    return;
}
exports.deleteCustomerSource = deleteCustomerSource;
//Update a Customer"s Default(Primary) Card Option:
async function updateCustomerDefaultSource(req, res) {
    const cardId = req.body.cardId;
    const customerId = req.params.id;
    console.log("Update default source of a customer with Id =>", `/stripes/customers/${customerId}/sources/default`);
    const options = {
        uri: `${functions.config().stripe.api_uri}/customers/${customerId}/sources/default`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        form: {
            default_source: cardId
        }
    };
    httpRequest.post(options, function (err, response, body) {
        const result = JSON.parse(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
    return;
}
exports.updateCustomerDefaultSource = updateCustomerDefaultSource;
//Charge a Customer:
async function chargePayment(req, res) {
    const amount = req.body.amount;
    const description = req.body.description;
    const source = req.body.source;
    const customer = req.body.customer;
    const accId = req.body.acct;
    const customerId = req.body.customerId;
    const fee = req.body.fee;
    console.log("Charge payment =>", "/stripes/charges");
    stripe.charges.create({
        amount: amount,
        currency: currency,
        description: description,
        source: source,
        customer: customer,
        application_fee_amount: fee,
        transfer_data: {
            destination: accId
        },
        metadata: {
            customerId: customerId
        }
    }).then((charge) => {
        return res.status(200).send(charge);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
    return;
}
exports.chargePayment = chargePayment;
//Charge a Customer via Apple Pay:
function chargeApplePay(req, res) {
    const amount = req.body.amount;
    const description = req.body.description;
    const source = req.body.source;
    const receiptEmail = req.body.receiptEmail;
    const accId = req.body.acct;
    const customerId = req.body.customerId;
    const fee = req.body.fee;
    console.log("Charge apple payment =>", "/stripes/applepay");
    stripe.charges.create({
        amount: amount,
        currency: currency,
        description: description,
        source: source,
        receipt_email: receiptEmail,
        application_fee_amount: fee,
        transfer_data: {
            destination: accId
        },
        metadata: { customerId: customerId }
    }).then((charge) => {
        return res.status(200).send(charge);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
    return;
}
exports.chargeApplePay = chargeApplePay;
//Version 2.5: 
function getBodyOrQueryValue(req, key) {
    if (req.body && req.body[key] !== undefined && req.body[key] !== null) {
        return req.body[key];
    }
    if (req.query && req.query[key] !== undefined && req.query[key] !== null) {
        return req.query[key];
    }
    return undefined;
}
function toStripeToken(raw) {
    if (typeof raw === "string") {
        return raw;
    }
    if (raw && typeof raw === "object") {
        if (typeof raw.id === "string") {
            return raw.id;
        }
        if (typeof raw.tokenId === "string") {
            return raw.tokenId;
        }
        if (typeof raw.stripeID === "string") {
            return raw.stripeID;
        }
    }
    return undefined;
}
function toRequiredString(raw) {
    if (typeof raw === "string") {
        return raw;
    }
    if (raw === undefined || raw === null) {
        return "";
    }
    return String(raw);
}
function toOptionalNumber(raw) {
    if (typeof raw === "number") {
        return Number.isFinite(raw) ? raw : undefined;
    }
    if (typeof raw === "string" && raw.trim().length > 0) {
        const parsed = Number(raw);
        return Number.isFinite(parsed) ? parsed : undefined;
    }
    return undefined;
}
function parseJsonSafe(body) {
    try {
        return JSON.parse(body);
    }
    catch {
        return { raw: body };
    }
}
//Fetch Transactions:
async function getTransactionsV2(req, res) {
    console.log("Get transactions =>", "/stripes/transactions");
    const options = {
        uri: `${functions.config().stripe.api_uri}/balance/history`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        form: {
            limit: constants_1.STRIPE_TRANSACTIONS_LIMIT
        }
    };
    //Handle HTTP Requests: 
    httpRequest.get(options, function (err, response, body) {
        if (err) {
            console.error(err);
            return res.status(400).send(err);
        }
        const result = parseJsonSafe(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.getTransactionsV2 = getTransactionsV2;
//Create a Stripe Account:
async function createAccountV2(req, res) {
    console.log("Create an account =>", "/stripes/accounts");
    const accToken = toStripeToken(getBodyOrQueryValue(req, "acct_token"));
    const bankToken = toStripeToken(getBodyOrQueryValue(req, "bank_token"));
    if (!accToken || !bankToken) {
        res.status(400).send({ message: "acct_token and bank_token are required." });
        return;
    }
    const options = {
        uri: `${functions.config().stripe.api_uri}/accounts`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        form: {
            country: "US",
            type: "custom",
            account_token: accToken,
            external_account: bankToken,
            "requested_capabilities[]": "transfers",
            business_profile: {
                support_url: "https://www.quicktutor.com/",
                url: "https://www.quicktutor.com/"
            }
        }
    };
    httpRequest.post(options, function (err, response, body) {
        if (err) {
            console.error(err);
            return res.status(400).send(err);
        }
        const result = parseJsonSafe(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.createAccountV2 = createAccountV2;
//Fetch a Stripe Account:
async function getAccountWithIdV2(req, res) {
    const accId = req.params.id;
    console.log("Get an account with id =>", `/stripes/accounts/${accId}`);
    stripe.accounts.retrieve(accId).then((account) => {
        return res.status(200).send(account);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.getAccountWithIdV2 = getAccountWithIdV2;
//Remove a Stripe Account:
async function removeAccountV2(req, res) {
    const accId = req.params.id;
    console.log("Remove an account with id =>", `/stripes/accounts/${accId}`);
    stripe.accounts.del(accId).then((result) => {
        return res.status(200).send({ message: result.deleted });
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.removeAccountV2 = removeAccountV2;
//Get all external Stripe accounts:
async function getAllExternalAccountsV2(req, res) {
    const accId = req.params.id;
    console.log("Get all external accounts with id =>", `/stripes/accounts/${accId}/banks`);
    stripe.accounts.listExternalAccounts(accId, {
        object: "bank_account"
    }).then((bank_accounts) => {
        return res.status(200).send(bank_accounts);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.getAllExternalAccountsV2 = getAllExternalAccountsV2;
//Add an External Account:
async function addExternalAccountV2(req, res) {
    const accId = req.params.id;
    const externalAccount = toStripeToken(getBodyOrQueryValue(req, "token"));
    console.log("Add an external account with Id =>", `/stripes/accounts/${accId}/banks`);
    if (!externalAccount) {
        res.status(400).send({ message: "token is required." });
        return;
    }
    stripe.accounts.createExternalAccount(accId, {
        external_account: externalAccount
    }).then((bankAcct) => {
        return res.status(200).send(bankAcct);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.addExternalAccountV2 = addExternalAccountV2;
//Delete a Stripe Connect Account"s Bank:
async function deleteExternalAccountV2(req, res) {
    const accId = req.params.id;
    const bankId = toRequiredString(getBodyOrQueryValue(req, "bankId"));
    if (!bankId) {
        res.status(400).send({ message: "bankId is required." });
        return;
    }
    console.log("Delete an external account with Id =>", `/stripes/accounts/${accId}/banks`);
    stripe.accounts.deleteExternalAccount(accId, bankId).then(() => {
        return stripe.accounts.listExternalAccounts(accId, {
            object: "bank_account"
        });
    }).then((bank_accounts) => {
        return res.status(200).send(bank_accounts);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.deleteExternalAccountV2 = deleteExternalAccountV2;
//Update Default Bank for Connect Account:
async function updateDefaultExternalAccountV2(req, res) {
    const accId = req.params.id;
    const bankId = toRequiredString(getBodyOrQueryValue(req, "bankId"));
    console.log("Update default external account with Id =>", `/stripes/accounts/${accId}/banks`);
    if (!bankId) {
        res.status(400).send({ message: "bankId is required." });
        return;
    }
    stripe.accounts.updateExternalAccount(accId, bankId, {
        default_for_currency: true
    }).then(() => {
        return stripe.accounts.listExternalAccounts(accId, {
            object: "bank_account"
        });
    }).then((bank_accounts) => {
        return res.status(200).send(bank_accounts);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.updateDefaultExternalAccountV2 = updateDefaultExternalAccountV2;
//Create a Stripe Payout to a Connect Account:
async function createPayoutV2(req, res) {
    const accId = req.params.id;
    console.log("Create a payout of an account with Id =>", `/stripes/accounts/${accId}/payouts`);
    stripe.balance.retrieve({
        stripe_account: accId
    }).then((balance) => {
        return stripe.payouts.create({
            amount: balance.available[0].amount,
            currency: balance.available[0].currency,
            method: "instant"
        }, {
            stripe_account: accId
        });
    }).then((payout) => {
        return res.status(200).send(payout);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.createPayoutV2 = createPayoutV2;
//Fetch an Account"s Transactions:
async function getAccountTransactionsV2(req, res) {
    const accId = req.params.id;
    console.log("Get all transactions of an account with Id =>", `/stripes/accounts/${accId}/transactions`);
    const options = {
        uri: `${functions.config().stripe.api_uri}/balance/history`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`,
            "Stripe-Account": accId
        },
        form: {
            limit: constants_1.STRIPE_ACCOUNT_TRANSACTIONS_LIMIT
        }
    };
    //Handle HTTP Requests:
    httpRequest.get(options, function (err, response, body) {
        if (err) {
            console.error(err);
            return res.status(400).send(err);
        }
        const result = parseJsonSafe(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.getAccountTransactionsV2 = getAccountTransactionsV2;
//Fetch An Account"s Balance (For Teaching Dashboard):
async function getAccountBalanceV2(req, res) {
    const accId = req.params.id;
    console.log("Get account balance from account Id =>", `/stripes/accounts/${accId}/balance`);
    stripe.balance.retrieve({
        stripe_account: accId
    }).then((balance) => {
        const balance_res = {
            balance: balance.available[0].amount + balance.pending[0].amount,
            transit: balance.available[0].amount,
            future_payout: balance.pending[0].amount
        };
        return res.status(200).send(balance_res);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.getAccountBalanceV2 = getAccountBalanceV2;
//Create a Stripe Customer
async function createCustomerV2(req, res) {
    const phone = toRequiredString(getBodyOrQueryValue(req, "phone"));
    const email = toRequiredString(getBodyOrQueryValue(req, "email"));
    const description = toRequiredString(getBodyOrQueryValue(req, "description")) || "Learner Account";
    console.log("Create a customer =>", '/stripes/customers');
    console.log("Get account balance from account Id =>", `/stripes/customers/${phone}/${email}/${description}`);
    stripe.customers.create({
        email: email,
        phone: phone,
        description: description
    }).then((customer) => {
        return res.status(200).send(customer);
    }).catch((error) => {
        return res.status(400).send(error);
    });
}
exports.createCustomerV2 = createCustomerV2;
// Fetch Stripe Customer w/ their Customer ID:
async function getCustomerWithIdV2(req, res) {
    const customerId = req.params.id;
    console.log("Get a customer with Id =>", `/stripes/customers/${customerId}`);
    const options = {
        uri: `${functions.config().stripe.api_uri}/customers/${customerId}`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        }
    };
    httpRequest.get(options, function (err, response, body) {
        if (err) {
            console.error(err);
            return res.status(400).send(err);
        }
        const result = parseJsonSafe(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.getCustomerWithIdV2 = getCustomerWithIdV2;
//Remove a Stripe Customer:
async function removeCustomerV2(req, res) {
    const customerId = req.params.id;
    console.log("Remove a customer with Id =>", `/stripes/customers/${customerId}`);
    stripe.customers.del(customerId).then((result) => {
        return res.status(200).send({ message: result.deleted });
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.removeCustomerV2 = removeCustomerV2;
//Fetch a Customer"s Cards:
async function getCustomerCardsV2(req, res) {
    const customerId = req.params.id;
    console.log("Get all cards of a customer with Id =>", `/stripes/customers/${customerId}/cards`);
    const options = {
        uri: `${functions.config().stripe.api_uri}/customers/${customerId}/sources`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        qs: {
            object: "card",
            limit: 100
        }
    };
    httpRequest.get(options, function (err, response, body) {
        if (err) {
            console.error(err);
            return res.status(400).send(err);
        }
        const result = parseJsonSafe(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.getCustomerCardsV2 = getCustomerCardsV2;
//Add a Customer"s Card:
async function addSourceToCustomerV2(req, res) {
    const token = toStripeToken(getBodyOrQueryValue(req, "token"));
    const customerId = req.params.id;
    console.log("Add a source to a customer with Id =>", `/stripes/customers/${customerId}/sources`);
    if (!token) {
        res.status(400).send({ message: "token is required." });
        return;
    }
    stripe.customers.createSource(customerId, {
        source: token
    }).then((card) => {
        return stripe.customers.update(customerId, {
            default_source: card.id
        });
    }).then(() => {
        return res.status(200).send({ message: "Added your card successfully." });
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.addSourceToCustomerV2 = addSourceToCustomerV2;
//Delete a Customer"s Card:
function deleteCustomerSourceV2(req, res) {
    const customerId = req.params.id;
    const card = toRequiredString(getBodyOrQueryValue(req, "card"));
    if (!card) {
        res.status(400).send({ message: "card is required." });
        return;
    }
    console.log("Delete a source of a customer with Id =>", `/stripes/customers/${customerId}/sources`);
    stripe.customers.deleteSource(customerId, card).then(() => {
        return stripe.customers.retrieve(customerId);
    }).then((customer) => {
        return res.status(200).send(customer);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.deleteCustomerSourceV2 = deleteCustomerSourceV2;
//Update a Customer"s Default(Primary) Card Option:
async function updateCustomerDefaultSourceV2(req, res) {
    const cardId = toRequiredString(getBodyOrQueryValue(req, "cardId"));
    const customerId = req.params.id;
    console.log("Update default source of a customer with Id =>", `/stripes/customers/${customerId}/sources/default`);
    if (!cardId) {
        res.status(400).send({ message: "cardId is required." });
        return;
    }
    const options = {
        uri: `${functions.config().stripe.api_uri}/customers/${customerId}/sources/default`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        form: {
            default_source: cardId
        }
    };
    httpRequest.post(options, function (err, response, body) {
        if (err) {
            console.error(err);
            return res.status(400).send(err);
        }
        const result = parseJsonSafe(body);
        if (200 === response.statusCode) {
            return res.status(200).send(result);
        }
        else {
            return res.status(400).send(result);
        }
    });
}
exports.updateCustomerDefaultSourceV2 = updateCustomerDefaultSourceV2;
//Charge a Customer:
async function chargePaymentV2(req, res) {
    const amount = toOptionalNumber(getBodyOrQueryValue(req, "amount"));
    const description = toRequiredString(getBodyOrQueryValue(req, "description"));
    const source = toStripeToken(getBodyOrQueryValue(req, "source"));
    const customer = toRequiredString(getBodyOrQueryValue(req, "customer"));
    const accId = toRequiredString(getBodyOrQueryValue(req, "acct"));
    const customerId = toRequiredString(getBodyOrQueryValue(req, "customerId"));
    const fee = toOptionalNumber(getBodyOrQueryValue(req, "fee")) || 0;
    if (!amount || !source || !accId) {
        res.status(400).send({ message: "amount, source, and acct are required." });
        return;
    }
    console.log("Charge payment =>", "/stripes/charges");
    stripe.charges.create({
        amount: amount,
        currency: currency,
        description: description,
        source: source,
        customer: customer,
        application_fee_amount: fee,
        transfer_data: {
            destination: accId
        },
        metadata: {
            customerId: customerId
        }
    }).then((charge) => {
        return res.status(200).send(charge);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.chargePaymentV2 = chargePaymentV2;
//Charge a Customer via Apple Pay:
function chargeApplePayV2(req, res) {
    const amount = toOptionalNumber(getBodyOrQueryValue(req, "amount"));
    const description = toRequiredString(getBodyOrQueryValue(req, "description"));
    const source = toStripeToken(getBodyOrQueryValue(req, "source"));
    const receiptEmail = toRequiredString(getBodyOrQueryValue(req, "receiptEmail"));
    const accId = toRequiredString(getBodyOrQueryValue(req, "acct"));
    const customerId = toRequiredString(getBodyOrQueryValue(req, "customerId"));
    const fee = toOptionalNumber(getBodyOrQueryValue(req, "fee")) || 0;
    console.log("Charge apple payment =>", "/stripes/applepay");
    if (!amount || !source || !accId) {
        res.status(400).send({ message: "amount, source, and acct are required." });
        return;
    }
    stripe.charges.create({
        amount: amount,
        currency: currency,
        description: description,
        source: source,
        receipt_email: receiptEmail,
        application_fee_amount: fee,
        transfer_data: {
            destination: accId
        },
        metadata: { customerId: customerId }
    }).then((charge) => {
        return res.status(200).send(charge);
    }).catch((error) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
exports.chargeApplePayV2 = chargeApplePayV2;
//# sourceMappingURL=index.js.map