# TypeScript Lab — Online Banking System

**Theme:** You are building a TypeScript module for an online banking application. Each part adds a layer to the system. Types you define early will be reused later.

---

## Part 1 — Core Types & Functions

### Exercise 1.1 — Type Annotations & Inference

Declare the following variables with explicit type annotations unless told otherwise. Log each value to the console.

1. A variable `accountNumber` holding the string `"EG-00291-4482"`.
2. A variable `balance` holding the number `12500.75`.
3. A variable `isActive` holding the boolean `true`.
4. A variable `interestRate` — annotate it with a type but do **not** initialize it. Then assign it `0.035` on the next line.

---

### Exercise 1.2 — The `any` Type

1. Declare a variable `apiResponse` with an explicit `any` annotation. Assign it `null`, then reassign it to `{ status: 200, data: "OK" }`. Log both values.
2. Declare a variable `rawInput` **without any annotation**. Assign it `"1000"`, then reassign it to `1000`. Write a comment explaining what TypeScript concept this demonstrates and what its risk is.

---

### Exercise 1.3 — Function Annotations

1. Write a function `calculateInterest(principal: number, rate: number, years: number): number` that returns `principal * rate * years`.

2. Write a function `formatCurrency(amount: number, currency: string = "EGP"): string` that returns a string like `"EGP 1,250.00"`. Use `.toFixed(2)`. The default value must make `formatCurrency(1250)` valid without passing a currency.

3. Write a function `printStatement(accountNumber: string, transactions: number[]): void` that logs each transaction to the console.

4. Write a function `throwInsufficientFunds(): never` that always throws `new Error("Insufficient funds")`.

5. Write a function `withdraw(balance: number, amount: number): number` that calls `throwInsufficientFunds()` if `amount > balance`, otherwise returns `balance - amount`.

---

### Exercise 1.4 — Method Parameter Inference

Given this array:

```typescript
const transactions: number[] = [500, -200, 1500, -300, 800, -50];
```

Do the following using `.filter()`, `.map()`, and `.reduce()`. Do **not** manually annotate the callback parameters — let TypeScript infer them:

1. Filter only the deposits (positive values) into `deposits`.
2. Filter only the withdrawals (negative values) into `withdrawals`.
3. Calculate `totalDeposited` using `.reduce()`.

---

## Part 2 — Object Types, Aliases & Intersections

### Exercise 2.1 — Type Aliases & Optional Properties

Define a `type` alias `Address` with:

| Property   | Type   | Required |
| ---------- | ------ | -------- |
| street     | string | Yes      |
| city       | string | Yes      |
| country    | string | Yes      |
| postalCode | string | No       |

Define a `type` alias `AccountHolder` with:

| Property    | Type    | Required |
| ----------- | ------- | -------- |
| id          | string  | Yes      |
| fullName    | string  | Yes      |
| email       | string  | Yes      |
| phoneNumber | string  | No       |
| age         | number  | Yes      |
| isVerified  | boolean | Yes      |

Create two objects: `holder1` with all properties, `holder2` without `phoneNumber`. Both must compile without errors.

---

### Exercise 2.2 — Nested Object Types

Define a `type` alias `BankAccount` with:

| Property      | Type          | Notes    |
| ------------- | ------------- | -------- |
| accountNumber | string        | readonly |
| balance       | number        | readonly |
| currency      | string        |          |
| holder        | AccountHolder | nested   |
| address       | Address       | nested   |
| createdAt     | Date          |          |

1. Create an object `account1` that satisfies `BankAccount`.
2. Try to reassign `account1.balance = 99999`. Write a comment explaining the error.
3. Write a function `printAccountSummary(account: BankAccount): void` that logs the account number, holder name, and balance formatted with `formatCurrency()` from Exercise 1.3.

---

### Exercise 2.3 — Type Alias Intersection

Define a `type` alias `Transaction` with:

| Property      | Type   | Notes    |
| ------------- | ------ | -------- |
| transactionId | string | readonly |
| amount        | number |          |
| date          | Date   |          |
| description   | string |          |

Define an intersected type `FailedTransaction` that is `Transaction` combined with:

| Property     | Type   |
| ------------ | ------ |
| errorCode    | number |
| errorMessage | string |

Create one `Transaction` object and one `FailedTransaction` object. Write a function `logTransaction(tx: Transaction): void` that logs all its fields, then pass both objects to it. Write a comment explaining why `FailedTransaction` is assignable to `Transaction`.

---

## Part 3 — Arrays, Unions, Type Narrowing & Literals

### Exercise 3.1 — Array Types

1. Declare a `string[]` array `beneficiaries` with at least 4 names.
2. Declare a `number[]` array `transactionAmounts` with at least 6 values.
3. Write a function `getTopTransactions(amounts: number[], topN: number): number[]` that returns the top N highest amounts in descending order.

---

### Exercise 3.2 — Union Types & Type Narrowing

1. Write a function `parseAmount(input: number | string): number` that:
    - If `input` is a string, strips `$` and `,` characters and converts it to a number.
    - If `input` is already a number, returns it directly.
    - Use `typeof` for narrowing. Add a comment explaining what type narrowing is doing here.

2. Write a function `describeBalance(balance: number | null | undefined): string` that:
    - Returns `"No account found"` if `balance` is `null` or `undefined`.
    - Returns `"Account is empty"` if balance is `0`.
    - Returns `"Balance: EGP X.XX"` for a positive value using `formatCurrency()`.
    - Returns `"Account overdrawn"` for a negative value.

---

### Exercise 3.3 — Literal Types

1. Define a literal type `TransactionType`: `"deposit"` | `"withdrawal"` | `"transfer"` | `"refund"`.
2. Define a literal type `AccountStatus`: `"active"` | `"suspended"` | `"closed"` | `"pending-verification"`.
3. Add `transactionType: TransactionType` to your `Transaction` type from Exercise 2.3.
4. Write a function `canWithdraw(status: AccountStatus): boolean` that returns `true` only if status is `"active"`.

---

## Part 4 — Tuples & Enums

### Exercise 4.1 — Tuple Types

1. Define a tuple type `TransactionRecord` as `[string, number, Date, TransactionType]` representing `[transactionId, amount, date, type]`.
2. Create three `TransactionRecord` values: one deposit, one withdrawal, one transfer.
3. Write a function `formatTransactionRecord(record: TransactionRecord): string` that returns a formatted string such as: `"[2024-12-01] TXN-001 | deposit | EGP +1,500.00"`.

---

### Exercise 4.2 — Enum Types

1. Define a string enum `NotificationChannel` with:
    - `Email = "EMAIL"`
    - `SMS = "SMS"`
    - `Push = "PUSH_NOTIFICATION"`

2. Define a numeric enum `HttpStatus` with: `OK = 200`, `BadRequest = 400`, `Unauthorized = 401`, `NotFound = 404`, `InternalServerError = 500`.

3. Write a function `sendNotification(channel: NotificationChannel, message: string): void` that logs the channel and message. Call it once for each channel.

---

## Part 5 — Interfaces

### Exercise 5.1 — Interface Definition & Reopening

1. Rewrite `AccountHolder` from Exercise 2.1 as an `interface` named `AccountHolderInterface` with the same properties.
2. Reopen `AccountHolderInterface` and add `preferredLanguage: string`.
3. Create an object `holderC` that satisfies both declarations combined.
4. Try to do the same reopening with a `type` alias. Write a comment explaining the error you see.

---

### Exercise 5.2 — Multiple Inheritance

Define these two interfaces:

**`AuditableInterface`**
| Property | Type |
|-----------|--------|
| createdAt | Date |
| updatedAt | Date |
| createdBy | string |

**`FullAccountHolderInterface`** — extends both `AccountHolderInterface` and `AuditableInterface`, and adds:

| Property | Type          |
| -------- | ------------- |
| accounts | BankAccount[] |
| status   | AccountStatus |

1. Create an object `fullHolder1` satisfying `FullAccountHolderInterface`.
2. Write a function `auditLog(entity: AuditableInterface): void` that logs `createdAt`, `updatedAt`, and `createdBy`. Pass `fullHolder1` to it and write a comment explaining why it works even though `fullHolder1` has more properties than `AuditableInterface` requires.

---

## Part 6 — Integration

Using all the types and functions from Parts 1–5, write a `runBankingSimulation()` function that does the following in order:

1. Creates a `FullAccountHolderInterface` object with two `BankAccount` objects inside it.
2. Calls `printAccountSummary()` on the first account.
3. Calls `withdraw()` with a valid amount and logs the result using `formatCurrency()`.
4. Calls `withdraw()` with an amount greater than the balance, catches the error, and logs `"Transaction failed: <error message>"`.
5. Calls `sendNotification()` with `NotificationChannel.Email` and a message summarizing the transaction.

Call `runBankingSimulation()` at the bottom of your file.
