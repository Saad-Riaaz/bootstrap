
var name = "Saad Riaz";
var age = 20;
var semester = null;
var cgpa = 3.5;

console.log(name);
console.log(age);
console.log(semester);
console.log(cgpa);

console.log(typeof name);      
console.log(typeof age);       
console.log(typeof semester); 
console.log(typeof cgpa);      


var x = 10;
var x = 20;  

let y = 10;



console.log(5 == "5");  
console.log(5 === "5");  



let marks = [80, 75, 90, 85, 95];

console.log(marks[0]);                 
console.log(marks[marks.length - 1]);  
console.log(marks.length);             // Total length


let data = ["Saad", 20, null, undefined];

console.log(data);



let account = {
    holderName: "Saad Riaz",
    accountNumber: 123456,
    balance: 50000,
    isActive: true,

    transactions: [1000, 2000, 3000],

    address: {
        street: "Sector 2",
        city: "Kohat",
        country: "Pakistan"
    }
};

// 2. Print properties
console.log(account.balance);
console.log(account.transactions[0]);
console.log(account.address.city);

// 3. Change city and add branch
account.address.city = "Peshawar";
account.branch = "Main Branch";

console.log(account.address.city);
console.log(account.branch);


// 1. showDetails() method
account.showDetails = function() {
    console.log("Holder Name:", this.holderName);
    console.log("Account Number:", this.accountNumber);
    console.log("Balance:", this.balance);
    console.log("City:", this.address.city);
};

// 2. deposit() method
account.deposit = function(amount) {
    if (amount > 0) {
        this.balance += amount;
        console.log("Amount deposited:", amount);
        console.log("New Balance:", this.balance);
    } 
    else {
        console.log("Invalid amount");
    }
};

// 3. withdraw() method
account.withdraw = function(amount) {
    if (amount <= 0) {
        console.log("Invalid amount");
    } 
    else if (amount > this.balance) {
        console.log("Insufficient balance");
    } 
    else {
        this.balance -= amount;
        console.log("Amount withdrawn:", amount);
        console.log("Remaining Balance:", this.balance);
    }
};

// 4. Calling all methods
account.showDetails();

account.deposit(5000);

account.withdraw(2000);

account.withdraw(100000);

account.deposit(-500);