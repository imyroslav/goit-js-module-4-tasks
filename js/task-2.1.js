/*
 * Типів транзакцій всього два.
 * Можна покласти чи зняти гроші з рахунку.
 */


const Transaction = {
    DEPOSIT: "deposit",
    WITHDRAW: "withdraw",
}

/*
 * Кожна транзакція це об'єкт із властивостями: id, type та amount
 */

const account = {
    // current balance
    balance: 0,

    // transaction hystory
    transactions: [],


/*
* Метод створює та повертає об'єкт транзакції.
* Приймає суму та тип транзакції.
*/
createTransaction(amount, type) {

    const transaction =  {
        amount,
        type,

        updateBalance() {
            if (type === deposit) {
                deposit(amount)
            } else {withdraw(amount)}
        }
    }   

    this.transactions.push(transaction);
 },

/*
* Метод, що відповідає за додавання суми до балансу.
* Приймає суму транзакції.
* Викликає createTransaction для створення об'єкта транзакції
* після чого додає його до історії транзакцій
*/
deposit(amount) {

    this.balance += amount
},

/*
* Метод, що відповідає за зняття суми з балансу.
* Приймає суму транзакції.
* Викликає createTransaction для створення об'єкта транзакції
* після чого додає його до історії транзакцій.
*
* Якщо amount більше ніж поточний баланс, виводь повідомлення
* про те, що зняття такої суми не можливе, недостатньо коштів.
*/
withdraw(amount) {

    this.balance -= amount
},

/*
* Метод повертає поточний баланс
*/
getBalance() {

    console.log(this.balance)
},

/*
* Метод шукає та повертає об'єкт транзакції по id
*/
getTransactionDetails(id) {

    console.log(this.transaction.id)
},

/*
* Метод повертає кількість коштів
* певного типу транзакції з усієї історії транзакцій
*/
getTransactionTotal(type) {


},

}

console.log(account.transactions)

createTransaction(100, deposit)
