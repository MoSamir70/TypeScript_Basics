const message: string = "Hello TypeScript -->>  Lab 1";

const app = document.getElementById("app");

if (app) {
    app.textContent = message;
}

//--------------

console.log("-------------- Part 1 — Core Types & Functions --------------------");

console.log(`---------------------------------------------`);
console.log("-- Exercise 1.1 — Type Annotations & Inference --");


let accountNumber: string = "EG-00291-4482";

let balance: number = 12500.75;

let isActive: boolean = true;

let interestRate: number;
interestRate = 0.035;

console.log(`Account Number: ${accountNumber}`);
console.log(`Balance: ${balance}`);
console.log(`Account Active: ${isActive}`);
console.log(`Interest Rate: ${interestRate}`);



// 1.2

console.log(`---------------------------------------------`);
console.log("-- Exercise 1.2 — The any Type --");


let apiResponse: any = null;

console.log(`API Response (Initial): ${apiResponse}`);

apiResponse = {
    status: 200,
    data: "OK"
};

console.log("API Response (After Update):", apiResponse);

// 2.2
// Declare a variable rawInput without any annotation. Assign it "1000", then reassign it to 1000. 
// Write a comment explaining what TypeScript concept this demonstrates and what its risk is.

//let rawInput = "1000";
//rawInput = 1000;  

// -----error---> Type 'number' is not assignable to type 'string'

// To solve error

let rawInput;

rawInput = "1000";
console.log(`Raw Input (String): ${rawInput}`);

rawInput = 1000;
console.log(`Raw Input (Number): ${rawInput}`);

// Since rawInput was declared without a type or initial value,
// TypeScript treats it as 'any'.
// This allows assigning different types later,
// but removes type safety and may cause runtime errors.


console.log(`---------------------------------------------`);
console.log("-- Exercise 1.3 — Function Annotations--");

// Concepts Target Form Question to Learn --> Parameter Types , Return Types , Default Parameters , void , never

// Write a function calculateInterest(principal: number, rate: number, years: number): number that returns principal * rate * years.

function calculateInterest(principal: number, rate: number, years: number): number {

    return principal * rate * years;
}

const interest = calculateInterest(10000, 0.05, 2);

console.log(`Calculated Interest: ${interest}`);
console.log(`----------------------`);

// Write a function formatCurrency(amount: number, currency: string = "EGP"): string that returns a string like "EGP 1,250.00". Use .toFixed(2). The default value must make formatCurrency(1250) valid without passing a currency

function formatCurrency( amount: number, currency: string = "EGP"): string {

    return `${amount.toFixed(2)} ${currency}`;
}

console.log(formatCurrency(1250)); // default currency = EGP

console.log(formatCurrency(1250, "USD"));
console.log(`----------------------`);

// Write a function printStatement(accountNumber: string, transactions: number[]): void that logs each transaction to the console.
// void = not return anything

function printStatement( accountNumber: string, transactions: number[]): void {

    console.log(`\nStatement For Account: ${accountNumber}`);

    for (const transaction of transactions) {
        console.log(`transaction: ${transaction}`);
    }
}


printStatement( accountNumber, [500, -200, 1500]);
console.log(`----------------------`);

// Write a function throwInsufficientFunds(): never that always throws new Error("Insufficient funds").

// Never =  throws an error or  infinite loop + Never terminate
// Void = terminate without return

function throwInsufficientFunds(): never {

    throw new Error("Insufficient funds");
}


// Write a function withdraw(balance: number, amount: number): number that calls throwInsufficientFunds() 
// if amount > balance, otherwise returns balance - amount

function withdraw( balance: number, amount: number): number {

    if (amount > balance) {
        throwInsufficientFunds();
    }

    return balance - amount;
}

// withdraw(1000, 5000); ----->> amount > balance, will throw error

// amount <= balance, will return new balance
const newBalance = withdraw(10000, 3000); 
console.log(`New Balance: ${formatCurrency(newBalance)}`); 
console.log(`----------------------`);


// Exercise 1.4 — Method Parameter type Inference

// Given this array:
// const transactions: number[] = [500, -200, 1500, -300, 800, -50];
// Do the following using .filter(), .map(), and .reduce(). 
// Do not manually annotate the callback parameters — let TypeScript infer them:
// Filter only the deposits (positive values) into deposits.
// Filter only the withdrawals (negative values) into withdrawals.
// Calculate totalDeposited using .reduce()


//----> transactions.filter((transaction: number) => ...) ------>>>> No need to annotate 

const transactions: number[] = [ 500,-200, 1500, -300, 800, -50 ];

const deposits = transactions.filter( transaction => transaction > 0); // [500, 1500, 800]

const withdrawals = transactions.filter( transaction => transaction < 0 ); // [-200, -300, -50]

const totalDeposited = deposits.reduce( (total, deposit) => total + deposit, 0 ); // 0 + 500 = 500, 500 + 1500 = 2000, 2000 + 800 = 2800

console.log("Deposits:", deposits);

console.log("Withdrawals:", withdrawals);

console.log(`Total Deposited: ${totalDeposited}`);
console.log(`----------------------`);



console.log(`---------- Part 2 — Object Types, Aliases & Intersections ------------`);

console.log(`--- Exercise 2.1 — Type Aliases & Optional Properties ---`);

// adress will be used in next exercises

type Address = {
    street: string;
    city: string;
    country: string;
    postalCode?: string; // Optional property
};

type AccountHolder = {
    id: string;
    fullName: string;
    email: string;
    phoneNumber?: string; // phoneNumber: string | undefined
    age: number;
    isVerified: boolean;
};

const holder1: AccountHolder = {
    id: "H001",
    fullName: "Mohamed Ahmed",
    email: "mohamed@gmail.com",
    phoneNumber: "+201001234567",
    age: 25,
    isVerified: true
};

// no phone number 
const holder2: AccountHolder = {
    id: "H002",
    fullName: "Sara Ali",
    email: "sara@gmail.com",
    age: 30,
    isVerified: false
};

console.log("Holder 1:", holder1);
console.log("Holder 2:", holder2);
console.log(`----------------------`);

console.log(`--------- Exercise 2.2 — Nested Object Types -------------`);

type BankAccount = {
    readonly accountNumber: string;
    readonly balance: number;

    currency: string;
    holder: AccountHolder;
    address: Address;
    createdAt: Date;
};

// 1- Create an object account1 that satisfies BankAccount.
const account1: BankAccount = {

    accountNumber: "ACC-1001",
    balance: 12500.75,

    currency: "EGP",
    holder: holder1,
    address: {
        street: "15 Nile Street",
        city: "Zagazig",
        country: "Egypt",
        postalCode: "44511"
    },

    createdAt: new Date()
};

// 2- Try to reassign account1.balance = 99999. Write a comment explaining the error
// account1.balance = 99999; // Error: Cannot assign to 'balance' because it is a read-only property.

// 3- Write a function printAccountSummary(account: BankAccount): void that logs the account number, holder name, and balance 
// formatted with formatCurrency() from Exercise 1.3.

function printAccountSummary(account: BankAccount): void {

    console.log("\n===== Account Summary =====");

    console.log( `Account Number: ${account.accountNumber}`);

    console.log( `Holder Name: ${account.holder.fullName}`); // Nested Objects    --->>> account.holder.fullName

    console.log( `Balance: ${formatCurrency( account.balance, account.currency)}` );
}

printAccountSummary(account1);

// Notes
// Nested Objects    --->>> account.holder.fullName
// Reuse AccountHolder , Address inside BankAccount Without Rewriting them

// --------->>>> Similar in dotnet to:

// public class BankAccount
// {
//     public string AccountNumber { get; init; }
//     public decimal Balance { get; init; }
//     public string Currency { get; set; }
//     public AccountHolder Holder { get; set; }
//     public Address Address { get; set; }
//     public DateTime CreatedAt { get; set; }
// }

console.log(`----------------------`);


console.log(`-------- Exercise 2.3 — Type Alias Intersection --------------`);

// 1- Define a type alias Transaction 
// 2- Define an intersected type FailedTransaction that is Transaction combined with:
// 3- Create one Transaction object and one FailedTransaction object. 
// Write a function logTransaction(tx: Transaction): void that logs all its fields, then pass both objects to it. 
// Write a comment explaining why FailedTransaction is assignable to Transaction

type Transaction = {
    readonly transactionId: string;
    amount: number;
    date: Date;
    description: string;
};


const transaction1: Transaction = {
    transactionId: "TXN-001",
    amount: 1500,
    date: new Date(),
    description: "Salary Deposit"
};

// add more properties
type FailedTransaction = Transaction & {
    errorCode: number;
    errorMessage: string;
};

const failedTransaction1: FailedTransaction = {

    transactionId: "TXN-002",
    amount: 5000,
    date: new Date(),
    description: "ATM Withdrawal",
    
    errorCode: 403,
    errorMessage: "Insufficient funds"
};

function logTransaction(tx: Transaction): void {

    console.log("\n===== Transaction =====");

    console.log( `Transaction ID: ${tx.transactionId}`);

    console.log(`Amount: ${tx.amount}`);

    console.log(`Date: ${tx.date}`);

    console.log( `Description: ${tx.description}`);
}


logTransaction(transaction1);
logTransaction(failedTransaction1);

// FailedTransaction can be passed where Transaction is expected
// because it contains all properties required by Transaction
// plus additional properties.

//------------------->>> dotnet Example


// class Transaction
// {
//     public string TransactionId;
//     public decimal Amount;
// }

// class FailedTransaction : Transaction
// {
//     public int ErrorCode;
//     public string ErrorMessage;
// }

// void LogTransaction(Transaction tx)
// {
// }

// LogTransaction(new FailedTransaction());
console.log(`----------------------`);

console.log(`--------- Part 3: Arrays, Union Types, Type Narrowing & Literal Types ------------`);
console.log(`--- Exercise 3.1 — Array Types ---`);
// 

// Declare a string[] array beneficiaries with at least 4 names.
// Declare a number[] array transactionAmounts with at least 6 values.
// Write a function getTopTransactions(amounts: number[], topN: number): number[] that returns the top N highest amounts in descending order

const beneficiaries: string[] = ["Ahmed","Sara","Mohamed","Mariam"];

// Array<string> = string[]

const transactionAmounts: number[] = [ 500,1500,250, 4000, 1200, 800];

function getTopTransactions( amounts: number[] , topN: number): number[] {

    return [...amounts]
        .sort((a, b) => b - a) // descending order
        .slice(0, topN);       // get top N -->> 0 is the starting index & topN is the number of elements ex = 3
}

// [...amounts]      --> create new array
// instead of
// amounts.sort(...) --> edit original array


const topTransactions = getTopTransactions( transactionAmounts , 3 ); // [4000, 1500, 1200]

console.log("Top Transactions:", topTransactions ); 
console.log(`----------------------`);



console.log(`--- Exercise 3.2 — Union Types & Type Narrowing ---`);

// Write a function parseAmount(input: number | string): number that:
// If input is a string, strips $ and , characters and converts it to a number.
// If input is already a number, returns it directly.
// Use typeof for narrowing. Add a comment explaining what type narrowing is doing here.

function parseAmount( input: number | string ): number 
{

    if (typeof input === "string") { // $1,500

        return Number(
            input
                .replace(/\$/g, "") // remove $ symbol --> 1,500
                .replace(/,/g, "")  // remove commas --> 1500
        );
    }

    return input;
}

// Type narrowing uses typeof
// to determine whether input is a string or a number.
// Inside the string branch, TypeScript treats input as string.

console.log(parseAmount("$1,500"));
console.log(parseAmount(2500));
console.log(`------------`);

// Write a function describeBalance(balance: number | null | undefined): string that:
// Returns "No account found" if balance is null or undefined.
// Returns "Account is empty" if balance is 0.
// Returns "Balance: EGP X.XX" for a positive value using formatCurrency().
// Returns "Account overdrawn" for a negative value

function describeBalance(balance: number | null | undefined): string {

    if (balance == null) { return "No account found"; }

    if (balance === 0) { return "Account is empty"; }

    if (balance > 0) { return `Balance: ${formatCurrency(balance)}`;}

    return "Account overdrawn"; // Negative balance
}

// Notes
// balance == null  --> both  null + undefined
// balance === null  --->> only null
// balance === undefined  ---> > only undefined

console.log(describeBalance(null));
console.log(describeBalance(undefined));
console.log(describeBalance(0));
console.log(describeBalance(12500.75));
console.log(describeBalance(-100));
console.log(`----------------------`);

console.log(`--- Exercise 3.3 — Literal Types ---`);

// Define a literal type TransactionType: "deposit" | "withdrawal" | "transfer" | "refund".
// Define a literal type AccountStatus: "active" | "suspended" | "closed" | "pending-verification".

// Notes
// let value: string; --> any  value
// let value: "deposit"; --> only "deposit" 

type TransactionType = | "deposit" | "withdrawal" | "transfer" | "refund"; 

type AccountStatus =  | "active" | "suspended" | "closed" | "pending-verification";

// 2- Add transactionType: TransactionType to your Transaction type from Exercise 2.3.

// type Transaction = {

//     readonly transactionId: string;
//     amount: number;
//     date: Date;
//     description: string;

//     transactionType: TransactionType;
// };

// const transaction1: Transaction = {

//     transactionId: "TXN-001",
//     amount: 1500,
//     date: new Date(),
//     description: "Salary",

//     transactionType: "deposit"
// };

// 3- Write a function canWithdraw(status: AccountStatus): boolean that returns true only if status is "active".

function canWithdraw( status: AccountStatus ): boolean {
    return status === "active";
}


console.log(canWithdraw("active")); // true

// benifit of Literal Types 
//  حماية من الأخطاء الإملائية
// canWithdraw("actve"); --> give Compile-time error instead of run time error

console.log(`----------------------`);

console.log(`--------- Part 4 — Tuples & Enums------------`);

console.log(`--- Exercise 4.1 — Tuple Types ---`);

// Exercise 4.1 — Tuple Types

// Define a tuple type TransactionRecord as [string, number, Date, TransactionType] representing [transactionId, amount, date, type].
// Create 3 TransactionRecord values: one deposit, one withdrawal, one transfer.

// Notes
// Tuple = fixed length array with spacific order
// array =  fixed length array  no spacific order  

type TransactionRecord = [ string, number, Date, TransactionType ];

const depositRecord: TransactionRecord = ["TXN-001", 1500, new Date("2026-01-10"), "deposit"];

const withdrawalRecord: TransactionRecord = [ "TXN-002",-500,new Date("2026-01-11"), "withdrawal"];

const transferRecord: TransactionRecord = [ "TXN-003",-1000,new Date("2026-01-12"), "transfer"];

// ترتيب مختلف = compile error

// const record: TransactionRecord = [
//     1500,
//     "TXN-001",
//     new Date(),
//     "deposit"
// ];



// Write a function formatTransactionRecord(record: TransactionRecord): string that returns a formatted string such as: 
// "[2024-12-01] TXN-001 | deposit | EGP +1,500.00".

function formatTransactionRecord(record: TransactionRecord): string {

    const [ transactionId, amount, date, type] = record;

    return `[${date.toISOString().split("T")[0]}] `
        + `${transactionId} | `
        + `${type} | `
        + `${formatCurrency(amount)}`;
}

console.log( formatTransactionRecord( depositRecord )); // [2026-01-10] TXN-001 | deposit | EGP 1,500.00
console.log( formatTransactionRecord( withdrawalRecord ));  // [2026-01-11] TXN-002 | withdrawal | EGP -500.00
console.log( formatTransactionRecord( transferRecord ));  // [2026-01-12] TXN-003 | transfer | EGP -1,000.00

//-------------
// Use Record instesed of array destructuring 

// const transactionId = record[0];
// const amount = record[1];
// const date = record[2];
// const type = record[3];

// we can do 
// const [
//     transactionId,
//     amount,
//     date,
//     type
// ] = record;
//------------------

// importanrt -->> tuple is used in --> React Hooks + API Results + Library Development

//-------------------

// Exercise 4.2 — Enum Types

// Define a string enum NotificationChannel with:
// Email = "EMAIL"
// SMS = "SMS"
// Push = "PUSH_NOTIFICATION"

enum NotificationChannel {
    Email = "EMAIL",
    SMS = "SMS",
    Push = "PUSH_NOTIFICATION"
}

// NotificationChannel.Emaill  --> Emaill typo -->  Comile error 
// "EMIAL" --> typo --> runtime error


// Define a numeric enum HttpStatus with: OK = 200, BadRequest = 400, Unauthorized = 401, NotFound = 404, InternalServerError = 500.

enum HttpStatus {
    OK = 200,
    BadRequest = 400,
    Unauthorized = 401,
    NotFound = 404,
    InternalServerError = 500
}

console.log(HttpStatus.OK); // 200

// Write a function sendNotification(channel: NotificationChannel, message: string): void that logs the channel and message.
//  Call it once for each channel

function sendNotification( channel: NotificationChannel, message: string): void {

    console.log(`[${channel}] ${message}` );
}

// Call it once for each channel --> Enum inside function

sendNotification( NotificationChannel.Email, "Deposit completed successfully" ); // output: [EMAIL] Deposit completed successfully
sendNotification( NotificationChannel.Push, "New login from unknown device" ); //output:[PUSH_NOTIFICATION] New login from unknown device
sendNotification( NotificationChannel.SMS, "Your balance is low" );           // output: [SMS] Your balance is low

// Notes
// Literal Types  Vs Enum


console.log(`----------------------`);

console.log(`--------- Part 5 — Interfaces ------------`);

console.log(`--- Exercise 5.1 — Interface Definition ---`);

// Exercise 5.1 — Interface Definition & Reopening

// Rewrite AccountHolder from Exercise 2.1 as an interface named AccountHolderInterface with the same properties.
// Reopen AccountHolderInterface and add preferredLanguage: string.
// Create an object holderC that satisfies both declarations combined.
// Try to do the same reopening with a type alias. Write a comment explaining the error you see.

interface AccountHolderInterface {
    id: string;
    fullName: string;
    email: string;
    phoneNumber?: string;
    age: number;
    isVerified: boolean;
}

// const holderA: AccountHolderInterface = {
//     id: "H001",
//     fullName: "Mohamed Ahmed",
//     email: "mohamed@gmail.com",
//     age: 25,
//     isVerified: true
// };


// Interface Reopening --> add more properties to interface without edit the  original
// Important For --->>> Angular & Express & React Ecosystem


interface AccountHolderInterface {  preferredLanguage: string; }


const holderC: AccountHolderInterface = {
    id: "H003",
    fullName: "Ali Hassan",
    email: "ali@gmail.com",
    phoneNumber: "+201000000000",
    age: 28,
    isVerified: true,
    preferredLanguage: "Arabic"
};


//-------- Type Alias Vs Interface Reopening

// type User = { id: string;};   
// type User = { role: string; }; // Error: Duplicate identifier 'User'

// Type aliases cannot be reopened.
// Re-declaring the same type alias causes
// a duplicate identifier error.

console.log(`----------------------`);

console.log(`--- Exercise 5.2 — Multiple Inheritance---`);

// Define these two interfaces:

// AuditableInterface

// Property	Type
// createdAt	Date
// updatedAt	Date
// createdBy	string
// FullAccountHolderInterface — extends both AccountHolderInterface and AuditableInterface, and adds:
// Property	Type
// accounts	BankAccount[]
// status	AccountStatus

interface AuditableInterface {
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
}

interface FullAccountHolderInterface extends AccountHolderInterface, AuditableInterface {

    accounts: BankAccount[];

    status: AccountStatus;
}

// Create an object fullHolder1 satisfying FullAccountHolderInterface.

const fullHolder1: FullAccountHolderInterface = {

    id: "H100",
    fullName: "Mohamed Ahmed",
    email: "mohamed@gmail.com",
    age: 30,
    isVerified: true,
    preferredLanguage: "Arabic",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "System",

    status: "active",
    accounts: [account1]
};

// Write a function auditLog(entity: AuditableInterface): void that logs createdAt, updatedAt, and createdBy. Pass fullHolder1 to it and write a comment explaining why it works even though fullHolder1 has more properties than AuditableInterface requires.

function auditLog(entity: AuditableInterface): void {

    console.log("\n===== Audit Log =====");

    console.log(`Created At: ${entity.createdAt}` );

    console.log( `Updated At: ${entity.updatedAt}`);

    console.log(  `Created By: ${entity.createdBy}`);
}

auditLog(fullHolder1);

// FullAccountHolderInterface includes all
// properties required by AuditableInterface.
// Therefore it can be passed wherever
// AuditableInterface is expected.


// interface Vs Type Alias --> مهم جدا 

// interface --> Models , DTOs , Classes , Contracts
// Type --> Utility Types , Union Types , Intersections , Tuples, Literal Types, Complex Combinations

console.log(`----------------------`);

console.log(`--------- Part 6 — Integration------------`);

// Using all the types and functions from Parts 1–5, write a runBankingSimulation() function that does the following in order:

// Creates a FullAccountHolderInterface object with two BankAccount objects inside it.
// Calls printAccountSummary() on the first account.
// Calls withdraw() with a valid amount and logs the result using formatCurrency().
// Calls withdraw() with an amount greater than the balance, catches the error, and logs "Transaction failed: <error message>".
// Calls sendNotification() with NotificationChannel.Email and a message summarizing the transaction.
// Call runBankingSimulation() at the bottom of your file.


// const accountA: BankAccount = {
//     accountNumber: "ACC-2001",

//     balance: 15000,

//     currency: "EGP",

//     holder: holderC,

//     address: {
//         street: "Nile Street",
//         city: "Zagazig",
//         country: "Egypt",
//         postalCode: "44511"
//     },

//     createdAt: new Date()
// };

// const accountB: BankAccount = {
//     accountNumber: "ACC-2002",

//     balance: 8000,

//     currency: "EGP",

//     holder: holderC,

//     address: {
//         street: "University Street",
//         city: "Cairo",
//         country: "Egypt"
//     },

//     createdAt: new Date()
// };



// const customer: FullAccountHolderInterface = {

//     id: "H500",

//     fullName: "Mohamed Ahmed",

//     email: "mohamed@gmail.com",

//     age: 30,

//     isVerified: true,

//     preferredLanguage: "Arabic",

//     createdAt: new Date(),

//     updatedAt: new Date(),

//     createdBy: "System",

//     status: "active",

//     accounts: [
//         accountA,
//         accountB
//     ]
// };



// printAccountSummary( customer.accounts[0] );

// const newBalance = withdraw(
//     customer.accounts[0].balance,
//     3000
// );


// console.log(
//     `Balance After Withdrawal: ${formatCurrency(newBalance)}`
// );


// throwInsufficientFunds()


// try {

//     withdraw(
//         customer.accounts[0].balance,
//         50000
//     );

// } catch (error) {

//     console.log(
//         `Transaction failed: ${(error as Error).message}`
//     );
// }


// sendNotification(
//     NotificationChannel.Email,
//     "Withdrawal completed successfully. New balance: "
//     + formatCurrency(newBalance)
// );

//---------------------------------------- all in one -------------------


// function runBankingSimulation(): void {

//     const accountA: BankAccount = {
//         accountNumber: "ACC-2001",

//         balance: 15000,

//         currency: "EGP",

//         holder: holderC,

//         address: {
//             street: "Nile Street",
//             city: "Zagazig",
//             country: "Egypt",
//             postalCode: "44511"
//         },

//         createdAt: new Date()
//     };

//     const accountB: BankAccount = {
//         accountNumber: "ACC-2002",

//         balance: 8000,

//         currency: "EGP",

//         holder: holderC,

//         address: {
//             street: "University Street",
//             city: "Cairo",
//             country: "Egypt"
//         },

//         createdAt: new Date()
//     };

//     const customer: FullAccountHolderInterface = {

//         id: "H500",

//         fullName: "Mohamed Ahmed",

//         email: "mohamed@gmail.com",

//         age: 30,

//         isVerified: true,

//         preferredLanguage: "Arabic",

//         createdAt: new Date(),

//         updatedAt: new Date(),

//         createdBy: "System",

//         status: "active",

//         accounts: [
//             accountA,
//             accountB
//         ]
//     };

//     printAccountSummary(
//         customer.accounts[0]
//     );

//     const newBalance = withdraw(
//         customer.accounts[0].balance,
//         3000
//     );

//     console.log(
//         `Balance After Withdrawal: ${formatCurrency(newBalance)}`
//     );

//     try {

//         withdraw(
//             customer.accounts[0].balance,
//             50000
//         );

//     } catch (error) {

//         console.log(
//             `Transaction failed: ${(error as Error).message}`
//         );
//     }

//     sendNotification(
//         NotificationChannel.Email,
//         `Withdrawal completed successfully. New balance: ${formatCurrency(newBalance)}`
//     );
// }

// runBankingSimulation();

//------------

