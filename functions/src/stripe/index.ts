// FILE: src > stripe > index.ts.
// PURPOSE: Handle Stripe API Functions.
// CREATED ON: 05/23/2019 | LAST UPDATED: 05/28/2022. 
// COPYRIGHT © 2017 - 2021 QUICKTUTOR, LLC. ALL RIGHTS RESERVED.

// Set Resoures:
import Stripe from "stripe";
import * as express from "express";
import * as httpRequest from "request";
import * as functions from "firebase-functions";

// Init Stripe 
const currency = "USD";

const stripe = new Stripe(functions.config().stripe.key, {
    apiVersion: "2020-08-27",
    typescript: true, 
});
import { STRIPE_ACCOUNT_TRANSACTIONS_LIMIT, STRIPE_TRANSACTIONS_LIMIT } from "../constants";

//Fetch Transactions:
export async function getTransactions(req: express.Request, res: express.Response) {

    console.log("Get transactions =>", "/stripes/transactions");

    const options = {
        uri: `${functions.config().stripe.api_uri}/balance/history`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        form: {
            limit: STRIPE_TRANSACTIONS_LIMIT
        }
    };
    //Handle HTTP Requests: 
    httpRequest.get(options, function (err: any, response: { statusCode: number; }, body: string) {

        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}

//Create a Stripe Account:
export async function createAccount(req: express.Request, res: express.Response) {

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
    httpRequest.post(options, function (err: any, response: { statusCode: number; }, body: string) {
        
        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}

//Fetch a Stripe Account:
export async function getAccountWithId(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Get an account with id =>", `/stripes/accounts/${accId}`);

    stripe.accounts.retrieve(accId).then((account: any) => {
        return res.status(200).send(account);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}

//Remove a Stripe Account:
export async function removeAccount(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Remove an account with id =>", `/stripes/accounts/${accId}`);

    stripe.accounts.del(accId).then((result: { deleted: any; }) => {
        return res.status(200).send({ message: result.deleted });

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}

export async function getAllExternalAccounts(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Get all external accounts with id =>", `/stripes/accounts/${accId}/banks`);

    stripe.accounts.listExternalAccounts(accId, {
        object: "bank_account"

    }).then((bank_accounts: any) => {
        return res.status(200).send(bank_accounts);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}

//Add External Account:
export async function addExternalAccount(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    const externalAccount = req.body.token;
    console.log("Add an external account with Id =>", `/stripes/accounts/${accId}/banks`);

    stripe.accounts.createExternalAccount(accId, {
        external_account: externalAccount

    }).then((bankAcct: any) => {
        return res.status(200).send(bankAcct);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}

//Delete a Stripe Connect Account"s Bank:
export async function deleteExternalAccount(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    const bankId = req.query.bankId!.toString();

    console.log("Delete an external account with Id =>", `/stripes/accounts/${accId}/banks`);

    stripe.accounts.deleteExternalAccount(accId, bankId).then(() => {
        return stripe.accounts.listExternalAccounts(accId, {
            object: "bank_account"
        });

    }).then((bank_accounts: any) => {
        return res.status(200).send(bank_accounts);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}

//Update Default Bank for Connect Account:
export async function updateDefaultExternalAccount(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    const bankId = req.body.bankId;
    console.log("Update default external account with Id =>", `/stripes/accounts/${accId}/banks`);

    stripe.accounts.updateExternalAccount(accId, bankId, {
        default_for_currency: true

    }).then(() => {
        return stripe.accounts.listExternalAccounts(accId, {
            object: "bank_account"
        });

    }).then((bank_accounts: any) => {
        return res.status(200).send(bank_accounts);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}

//Create a Stripe Payout to a Connect Account:
export async function createPayout(req: express.Request, res: express.Response) {
    
    const accId = req.params.id;
    console.log("Create a payout of an account with Id =>", `/stripes/accounts/${accId}/payouts`);

    stripe.balance.retrieve({
        stripe_account: accId

    }).then((balance: { available: { currency: any, amount: any }[]; }) => {

        return stripe.payouts.create({
            amount: balance.available[0].amount,
            currency: balance.available[0].currency,
            method: "instant"
        }, {
            stripe_account: accId
        });

    }).then((payout: any) => {
        return res.status(200).send(payout);

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}

//Fetch an Account"s Transactions:
export async function getAccountTransactions(req: express.Request, res: express.Response) {

    const accId = req.params.id;

    console.log("Get all transactions of an account with Id =>", `/stripes/accounts/${accId}/transactions`);

    const options = {
        uri: `${functions.config().stripe.api_uri}/balance/history`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`,
            "Stripe-Account": accId
        },
        form: {
            limit: STRIPE_ACCOUNT_TRANSACTIONS_LIMIT
        }
    };
    //Handle HTTP Requests:
    httpRequest.get(options, function (err: any, response: { statusCode: number; }, body: string) {

        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}

//Fetch An Account"s Balance (For Teaching Dashboard):
export async function getAccountBalance(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Get account balance from account Id =>", `/stripes/accounts/${accId}/balance`);

    stripe.balance.retrieve({
        stripe_account: accId

    }).then((balance: { available: { amount: any; }[]; pending: { amount: any; }[]; }) => {

        const balance_res = {
            balance: balance.available[0].amount + balance.pending[0].amount,
            transit: balance.available[0].amount,
            future_payout: balance.pending[0].amount
        };
        return res.status(200).send(balance_res);

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}

//Create a Stripe Customer
export async function createCustomer(req: express.Request, res: express.Response) {

    const phone = req.body.phone;
    const email = req.body.email;
    const description = req.body.description;

    console.log("Create a customer =>", '/stripes/customers');
    console.log("Get account balance from account Id =>", `/stripes/customers/${phone}/${email}/${description}`);
   
    stripe.customers.create({
        email: email,
        phone: phone,
        description: description

    }).then((customer: any) => {
        return res.status(200).send(customer);

    }).catch((error: any) => {
        return res.status(400).send(error);
    });
}

export async function getCustomerWithId(req: express.Request, res: express.Response) {
    
    const customerId = req.params.id;
    console.log("Get a customer with Id =>", `/stripes/customers/${customerId}`);

    const options = {
        uri: `${functions.config().stripe.api_uri}/customers/${customerId}`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        }
    };
    httpRequest.get(options, function (err: any, response: { statusCode: number }, body: string) {
        
        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}

//Remove a Stripe Customer:
export async function removeCustomer(req: express.Request, res: express.Response) {

    const customerId = req.params.id;

    console.log("Remove a customer with Id =>", `/stripes/customers/${customerId}`);

    stripe.customers.del(customerId).then((result: { deleted: any; }) => {
        return res.status(200).send({ message: result.deleted });

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}

//Fetch a Customer"s Cards:
export async function getCustomerCards(req: express.Request, res: express.Response) {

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
    httpRequest.get(options, function (err: any, response: { statusCode: number }, body: string) {
        
        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}

//Add a Customer"s Card:
export async function addSourceToCustomer(req: express.Request, res: express.Response) {

    const customerId = req.params.id;
    const token = req.body.token;
    console.log("Add a source to a customer with Id =>", `/stripes/customers/${customerId}/sources`);

    stripe.customers.createSource(customerId, {
        source: token

    }).then((card: { id: any; }) => {
        return stripe.customers.update(customerId, {
            default_source: card.id
        });

    }).then(() => {
        return res.status(200).send({ message: "Added your card successfully." });

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}

//Delete a Customer"s Card:
export function deleteCustomerSource(req: express.Request, res: express.Response) {

    const customerId = req.params.id;
    const card = req.query.card!.toString();

    console.log("Delete a source of a customer with Id =>", `/stripes/customers/${customerId}/sources`);

    stripe.customers.deleteSource(customerId, card).then(() => {
        return stripe.customers.retrieve(customerId);

    }).then((customer: any) => {
        return res.status(200).send(customer);

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}

//Update a Customer"s Default(Primary) Card Option:
export async function updateCustomerDefaultSource(req: express.Request, res: express.Response) {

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
    httpRequest.post(options, function (err: any, response: { statusCode: number }, body: string) {
        
        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}

//Charge a Customer:
export async function chargePayment(req: express.Request, res: express.Response) {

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

    }).then((charge: any) => {
        return res.status(200).send(charge);
    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}

//Charge a Customer via Apple Pay:
export function chargeApplePay(req: express.Request, res: express.Response) {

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

    }).then((charge: any) => {
        return res.status(200).send(charge);

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}

//Version 2.5: 

//Fetch Transactions:
export async function getTransactionsV2(req: express.Request, res: express.Response) {

    console.log("Get transactions =>", "/stripes/transactions");

    const options = {
        uri: `${functions.config().stripe.api_uri}/balance/history`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        },
        form: {
            limit: STRIPE_TRANSACTIONS_LIMIT
        }
    };
    //Handle HTTP Requests: 
    httpRequest.get(options, function (err: any, response: { statusCode: number; }, body: string) {

        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}
//Create a Stripe Account:
export async function createAccountV2(req: express.Request, res: express.Response) {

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
    httpRequest.post(options, function (err: any, response: { statusCode: number; }, body: string) {
        
        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}
//Fetch a Stripe Account:
export async function getAccountWithIdV2(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Get an account with id =>", `/stripes/accounts/${accId}`);

    stripe.accounts.retrieve(accId).then((account: any) => {
        return res.status(200).send(account);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
//Remove a Stripe Account:
export async function removeAccountV2(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Remove an account with id =>", `/stripes/accounts/${accId}`);

    stripe.accounts.del(accId).then((result: { deleted: any; }) => {
        return res.status(200).send({ message: result.deleted });

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
//Get all external Stripe accounts:
export async function getAllExternalAccountsV2(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Get all external accounts with id =>", `/stripes/accounts/${accId}/banks`);

    stripe.accounts.listExternalAccounts(accId, {
        object: "bank_account"

    }).then((bank_accounts: any) => {
        return res.status(200).send(bank_accounts);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
//Add an External Account:
export async function addExternalAccountV2(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    const externalAccount = req.body.token;
    console.log("Add an external account with Id =>", `/stripes/accounts/${accId}/banks`);

    stripe.accounts.createExternalAccount(accId, {
        external_account: externalAccount

    }).then((bankAcct: any) => {
        return res.status(200).send(bankAcct);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
//Delete a Stripe Connect Account"s Bank:
export async function deleteExternalAccountV2(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    const bankId = req.query.bankId!.toString();

    console.log("Delete an external account with Id =>", `/stripes/accounts/${accId}/banks`);

    stripe.accounts.deleteExternalAccount(accId, bankId).then(() => {
        return stripe.accounts.listExternalAccounts(accId, {
            object: "bank_account"
        });

    }).then((bank_accounts: any) => {
        return res.status(200).send(bank_accounts);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
//Update Default Bank for Connect Account:
export async function updateDefaultExternalAccountV2(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    const bankId = req.body.bankId;
    console.log("Update default external account with Id =>", `/stripes/accounts/${accId}/banks`);

    stripe.accounts.updateExternalAccount(accId, bankId, {
        default_for_currency: true

    }).then(() => {
        return stripe.accounts.listExternalAccounts(accId, {
            object: "bank_account"
        });

    }).then((bank_accounts: any) => {
        return res.status(200).send(bank_accounts);

    }).catch((error: any) => {
        console.error(error);
        return res.status(400).send(error);
    });
}
//Create a Stripe Payout to a Connect Account:
export async function createPayoutV2(req: express.Request, res: express.Response) {
    
    const accId = req.params.id;
    console.log("Create a payout of an account with Id =>", `/stripes/accounts/${accId}/payouts`);

    stripe.balance.retrieve({
        stripe_account: accId

    }).then((balance: { available: { currency: any, amount: any }[]; }) => {

        return stripe.payouts.create({
            amount: balance.available[0].amount,
            currency: balance.available[0].currency,
            method: "instant"
        }, {
            stripe_account: accId
        });

    }).then((payout: any) => {
        return res.status(200).send(payout);

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}
//Fetch an Account"s Transactions:
export async function getAccountTransactionsV2(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Get all transactions of an account with Id =>", `/stripes/accounts/${accId}/transactions`);

    const options = {
        uri: `${functions.config().stripe.api_uri}/balance/history`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`,
            "Stripe-Account": accId
        },
        form: {
            limit: STRIPE_ACCOUNT_TRANSACTIONS_LIMIT
        }
    };
    //Handle HTTP Requests:
    httpRequest.get(options, function (err: any, response: { statusCode: number; }, body: string) {

        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}
//Fetch An Account"s Balance (For Teaching Dashboard):
export async function getAccountBalanceV2(req: express.Request, res: express.Response) {

    const accId = req.params.id;
    console.log("Get account balance from account Id =>", `/stripes/accounts/${accId}/balance`);

    stripe.balance.retrieve({
        stripe_account: accId

    }).then((balance: { available: { amount: any; }[]; pending: { amount: any; }[]; }) => {

        const balance_res = {
            balance: balance.available[0].amount + balance.pending[0].amount,
            transit: balance.available[0].amount,
            future_payout: balance.pending[0].amount
        };
        return res.status(200).send(balance_res);

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}
//Create a Stripe Customer
export async function createCustomerV2(req: express.Request, res: express.Response) {

    const phone = req.body.phone;
    const email = req.body.email;
    const description = req.body.description;

    console.log("Create a customer =>", '/stripes/customers');
    console.log("Get account balance from account Id =>", `/stripes/customers/${phone}/${email}/${description}`);
   
    stripe.customers.create({
        email: email,
        phone: phone,
        description: description

    }).then((customer: any) => {
        return res.status(200).send(customer);

    }).catch((error: any) => {
        return res.status(400).send(error);
    });
}
// Fetch Stripe Customer w/ their Customer ID:
export async function getCustomerWithIdV2(req: express.Request, res: express.Response) {
    
    const customerId = req.params.id;
    console.log("Get a customer with Id =>", `/stripes/customers/${customerId}`);

    const options = {
        uri: `${functions.config().stripe.api_uri}/customers/${customerId}`,
        headers: {
            Authorization: `Bearer ${functions.config().stripe.key}`
        }
    };
    httpRequest.get(options, function (err: any, response: { statusCode: number }, body: string) {
        
        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}
//Remove a Stripe Customer:
export async function removeCustomerV2(req: express.Request, res: express.Response) {

    const customerId = req.params.id;
    console.log("Remove a customer with Id =>", `/stripes/customers/${customerId}`);

    stripe.customers.del(customerId).then((result: { deleted: any; }) => {
        return res.status(200).send({ message: result.deleted });

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}
//Fetch a Customer"s Cards:
export async function getCustomerCardsV2(req: express.Request, res: express.Response) {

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
    httpRequest.get(options, function (err: any, response: { statusCode: number }, body: string) {
        
        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}
//Add a Customer"s Card:
export async function addSourceToCustomerV2(req: express.Request, res: express.Response) {

    const token = req.body.token;
    const customerId = req.params.id;

    console.log("Add a source to a customer with Id =>", `/stripes/customers/${customerId}/sources`);

    stripe.customers.createSource(customerId, {
        source: token

    }).then((card: { id: any; }) => {
        return stripe.customers.update(customerId, {
            default_source: card.id
        });

    }).then(() => {
        return res.status(200).send({ message: "Added your card successfully." });

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}
//Delete a Customer"s Card:
export function deleteCustomerSourceV2(req: express.Request, res: express.Response) {

    const customerId = req.params.id;
    const card = req.query.card!.toString();
    console.log("Delete a source of a customer with Id =>", `/stripes/customers/${customerId}/sources`);

    stripe.customers.deleteSource(customerId, card).then(() => {
        return stripe.customers.retrieve(customerId);

    }).then((customer: any) => {
        return res.status(200).send(customer);

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}
//Update a Customer"s Default(Primary) Card Option:
export async function updateCustomerDefaultSourceV2(req: express.Request, res: express.Response) {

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
    httpRequest.post(options, function (err: any, response: { statusCode: number }, body: string) {
        
        const result = JSON.parse(body);

        if (200 === response.statusCode) {
            return res.status(200).send(result);
        } else {
            return res.status(400).send(result);
        }
    });
}
//Charge a Customer:
export async function chargePaymentV2(req: express.Request, res: express.Response) {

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

    }).then((charge: any) => {
        return res.status(200).send(charge);
    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}
//Charge a Customer via Apple Pay:
export function chargeApplePayV2(req: express.Request, res: express.Response) {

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

    }).then((charge: any) => {
        return res.status(200).send(charge);

    }).catch((error: any) => {

        console.error(error);
        return res.status(400).send(error);
    });
}
