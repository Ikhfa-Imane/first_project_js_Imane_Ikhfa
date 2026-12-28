// ### First Project JavaScript:

// ## 1 - Instructions:
// - Create a folder named: first_project_js_firstName_lastName
// - Create a repository with the same name as the folder
// - Adhere to the folder structure
// - Individual work
// - Minimum of 10 commits
// - Deadline: One day
// - Use of object classes, arrays, functions, prompts, etc.

// ## 2 - Project Objective:
// - Create a JavaScript program that simulates logging into a bank account using only the console to interact with the user.

// ## 3 - Instructions:
// - Account Creation and Management:
//     + Allow the user, via prompts, to choose between signing up, logging in, or changing the password.
//     + If the user only writes "exit," they exit the current process, and the choice question is asked again.
//         * If the user chooses to sign up, here are the details they must enter:
//             # Name (Full):
//             - Check for leading or trailing spaces.
//             - The first letter should be capitalized.
//             - After each space, the first letter should remain capitalized.
//             - Check that all other characters are in lowercase.
//             - Do not save the Name if it has less than 5 characters (excluding spaces).
//             - Do not save the Name if it contains numbers, "@", or similar special characters.

//             # Email:
//             - Check for leading or trailing spaces.
//             - Convert all letters to lowercase.
//             - Do not save the Email if it has spaces in the middle.
//             - Do not save the Email if it has fewer than 10 characters (excluding spaces).
//             - Do not save the Email if it does not contain exactly one "@" symbol.
//             - Ensure the email is unique.

//             # Age:
//             - Check for leading, trailing, or middle spaces.
//             - Verify that only digits are entered.
//             - Do not save the Age if it has 0 characters, or if it has 3 characters or more.

//             # Password:
//             - Check for leading or trailing spaces.
//             - Do not save the Password if it has spaces in the middle.
//             - Require at least one special character from the set: ["@", "#", "-", "+", "*", "/"].
//             - Require at least 7 characters to confirm the password.

//             # Password_confirmed:
//             - The user must re-enter their exact password; otherwise, they are blocked.

//         * If the user chooses to log in, here are the details they must enter:
//             # Email:
//             - Check if the email exists in our Database.
            
//             # Password:
//             - Check if the entered password is associated with the previously entered email.

//         * If the user chooses to change the password:
//             - They must enter their existing Email in the Database.

//         * After the user logs in, display the amount they have in their bank (user's choice) and offer them services:
//             # Logout:
//             - If the user chooses this option, they are logged out and offered the option, as at the beginning, to sign up, log in, or change the password.
            
//             # Withdraw Money:
//             - If the user chooses this option, they can withdraw an amount from their bank (not exceeding the available amount).
            
//             # Deposit Money:
//             - If the user chooses this option, they can deposit the desired amount (not exceeding 1000 dirhams).
            
//             # Take a Loan:
//             - If the user chooses this option, they can take a loan up to 20% of what they already have.
//             - They receive an additional 20%, but lose 10% with each login until reaching the amount of their loan.
            
//             # Invest:
//             - If the user chooses this option, they can invest any amount in the bank.
//             - Upon the next login, they will receive 20% of their investment each time until reaching 120% (earning 20% on each investment).
            
//             # History:
//             - Ability to view the entire transaction history.


// Solution:

let accounts ={};

function signup() {
    alert("SIGN UP");
    let name = prompt("Dkhel name:");
     if (name === null || name === "exit");

    if (name !== name.trim()) {
        alert("makhessch ikoun space f lbdaya oula lekher");
    }

    if (name.length < 5) {
        alert("name dialek khess ikoun fih 3el aqal 5 caractères");
    }

   if (!/^[A-Z][a-z]*(?: [A-Z][a-z]*)*$/.test(name)) {
    alert("Name khessou ibda b majuscule");
}

    let email = prompt("Dkhel email dialek:");
    if (email === null || email === "exit");

    if (email !== email.trim()) {
        alert("makhessch ikoun space f lbdaya oula lekher");
    }

    email = email.toLowerCase();

    if (email.includes(" ")) {
        alert("email makhass ikoun fih spaces");
    }

    if (email.length < 10) {
        alert("email khass ikoun fih 3la l aqal 10 caractères");
    }

    if ((email.match(/@/g) || []).length !== 1) {
        alert("email khess ikoun fih ghir @ we7da");
        
    }

    if (accounts[email]) {
        alert("Had l email déjà exist");
        return;
    }
   

    let age = prompt("Dkhel l age dialek:");

    if (age === null || age === "exit");

    if (age.includes(" ")) {
        alert("Age makhess ikoun fih spaces");
       
    }

    if (!/^\d+$/.test(age)) {
        alert("age khess ikoun ghir arqam");
       
    }

    if (age.length === 0 || age.length >= 3) {
        alert("Age khess ikoun fih 1 oula 2 dial arqam");
       
    }

   let password = prompt("Dkhel password:");

   if (password === null || password === "exit");

    if (password !== password.trim()) {
        alert("makhessch ikoun space f lbdaya oula lekher");
     
    }

    if (password.includes(" ")) {
        alert("Password makhessch ikoun fih spaces");
        
    }

    if (!/[@#\-+*/]/.test(password)) {
        alert("Password khess ikoun fih au moins caratère spécial wa7ed");
    }

    if (password.length < 7) {
        alert("Password khess ikoun fih au moins 7 caractères");
        return;
    }
   
    let passwConfirmé = prompt("Confirm your password:");

    if (passwConfirmé === null || passwConfirmé === "exit");

    if (passwConfirmé !== password) {
        alert("ur passwords are different");
    }

   accounts[email] = {
    name: name,
    age: age,
    password: password,
    balance: 1000};
   alert("Account tcréa");}

function login() {
    alert("LOGIN");

    let email = prompt("email:");
    if (email === null || email === "exit") ;

    email = email.toLowerCase();

    let password = prompt("Password:");
    if (password === null || password === "exit") ;

    if (accounts[email] && accounts[email].password === password) {
        alert("Rak tloggiti");
        bankMenu(email);
    }
    else {
        alert("Wa7ed men les accès dialek ghalet");
    }
}

function changePassword() {
    alert("Bdel password");
    let email = prompt("email:");

     if (!accounts[email]) {
        alert("Had l account makayench");
        return;
    }

    let oldPass = prompt("Old password:");
    if (oldPass === null || oldPass === "exit");

    if (accounts[email].password !== oldPass) {
        alert("Password incorrect");
        return;
    }

    let newPass = prompt("New password:");
    if (newPass === null || newPass === "exit");

    accounts[email].password = newPass;

    alert("Password modifié");
}

function Menu() {
    while (true) {
        let khtiyarat = prompt(
            "Menu\n" +
            "1) Sign up\n" +
            "2) Log in\n" +
            "3) Change password\n" +
            "4) Exit\n\n" +
            "Khtar chi option:"
        );

        if (khtiyarat == "1") signup();
        else if (khtiyarat == "2") login();
        else if (khtiyarat == "3") changePassword();
        else if (khtiyarat == "4") {
            alert("Bsslama");
            break;
        } else {
            alert("Invalide");
        }
    }
}


function bankMenu(email) {

    while (true) {

        alert("ur balance: " + accounts[email].balance + "mad");

        let options = prompt(
            "Bank services\n" +
            "1) Logout\n" +
            "2) Withdraw Money\n" +
            "3) Deposit Money\n" +
            "4) Take a Loan\n" +
            "5) Invest\n" +
            "6) History\n" +
            "Khtar chi option:"
        );

        if (options === null || options === "exit");

        if (options === "1") {
            alert("u're logged out");        }

        else if (options === "2") {

            let amount = prompt("Bghiti dir retrait dial ch7al");

            if (amount === null || amount === "exit");

            amount = Number(amount);

            if (isNaN(amount) || amount <= 0) {
                alert("Invalide");
            }

            else if (amount > accounts[email].balance) {
                alert("Flouss makafyach");
            }

            else {
                accounts[email].balance = accounts[email].balance - amount;

                alert("Retrait done");
                alert("ur new balance is: " + accounts[email].balance + "mad");
            }
        }

        else {
            alert("Invalide");
        }
    }
}



Menu();