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

let accounts = [];

function signup() {
    alert("SIGN UP");
    let name = prompt("Dkhel name:");
     if (name === null || name === "exit") return;

    if (name !== name.trim()) {
        alert("makhessch ikoun space f lbdaya oula lekher");
        return;
    }

    if (name.length < 5) {
        alert("name dialek khess ikoun fih 3el aqal 5 caractères");
        return;
    }

    if (name.charAt(0).toUpperCase() + name.slice(2).toLowerCase()) {
        alert("name khessou ibda b majuscule");
        return;
    }

    let email = prompt("Dkhel email dialek:");
    if (email === null || email === "exit") return;

    if (email !== email.trim()) {
        alert("makhessch ikoun space f lbdaya oula lekher");
        return;
    }

    email = email.toLowerCase();

    if (email.includes(" ")) {
        alert("email makhass ikoun fih spaces");
        return;
    }

    if (email.length < 10) {
        alert("email khass ikoun fih 3la l aqal 10 caractères");
        return;
    }

    if ((email.match(/@/g) || []).length !== 1) {
        alert("email khess ikoun fih ghir @ we7da");
        return;
    }

    if (accounts[email]) {
        alert("Had l email déjà exist");
        return;
    }
   

    let age = prompt("Dkhel l age dialek:");

    if (age === null || age === "exit") return;

    if (age.includes(" ")) {
        alert("Age makhess ikoun fih spaces");
        return;
    }

    if (!/^\d+$/.test(age)) {
        alert("age khess ikoun ghir arqam");
        return;
    }

    if (age.length === 0 || age.length >= 3) {
        alert("Age khess ikoun fih 1 oula 2 dial arqam");
        return;
    }

   let password = prompt("Dkhel password:");

   if (password === null || password === "exit") return;

    if (password !== password.trim()) {
        alert("makhessch ikoun space f lbdaya oula lekher");
        return;
    }

    if (password.includes(" ")) {
        alert("Password makhessch ikoun fih spaces");
        return;
    }

    if (!/[@#\-+*/]/.test(password)) {
        alert("Password khess ikoun fih au moins caratère spécial wa7ed");
        return;
    }

    if (password.length < 7) {
        alert("Password khess ikoun fih au moins 7 caractères");
        return;
    }
   
    let passwConfirmé = prompt("Confirm your password:");

    if (passwConfirmé === null || passwConfirmé === "exit") return;

    if (passwConfirmé !== password) {
        alert("ur passwords are different");
        return;
    }

    accounts[name] = password;
    alert("Account tcréa");
}

function login() {
    alert("LOGIN");
    let name = prompt("Username:");
    let password = prompt("Password:");

    if (accounts[name] === password) {
        alert("Rak tloggiti");
    } else {
        alert("Wa7ed men les accès dialek ghalet");
    }
}

function changePassword() {
    alert("Bdel password");
    let name = prompt("name:");

    if (!accounts[username]) {
        alert("Had l account makayench");
        return;
    }

    let oldPass = prompt("Old password:");

    if (accounts[name] !== oldPass) {
        alert("Password incorrect");
        return;
    }

    let newPass = prompt("New password:");
    accounts[name] = newPass;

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

Menu();
