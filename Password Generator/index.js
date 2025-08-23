document.getElementById("myButton").addEventListener("click", function(event) {
    event.preventDefault();

    const passwordLength = parseInt(document.getElementById("number").value);
    const includesLowercase = document.getElementById("includesLowercase").checked;
    const includesUppercase = document.getElementById("includesUppercase").checked;
    const includesSymbols = document.getElementById("includesSymbols").checked;
    const includesNumbers = document.getElementById("includesNumbers").checked;

    const password = generatePassword(passwordLength, includesLowercase, includesUppercase, includesSymbols, includesNumbers);

    if (password) {
        document.getElementById("Password").textContent = `The generated password is: ${password}`;
        document.getElementById("message").textContent = ''; // Clear any previous messages
    }
});

function generatePassword(passwordLength, includesLowercase, includesUppercase, includesSymbols, includesNumbers) {
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const symbolChars = '!@#$%^&*()_+=-';
    const numberChars = '0123456789';

    let allowedchars = '';
    let password = '';

    if (passwordLength <= 3) {
        document.getElementById("message").textContent = "The length of the password must at least be 4";
        return '';
    }

    if (!includesLowercase && !includesUppercase && !includesSymbols && !includesNumbers) {
        document.getElementById("message").textContent = 'You have to select at least 1 set of characters.';
        return '';
    }

    allowedchars += includesLowercase ? lowercaseChars : '';
    allowedchars += includesUppercase ? uppercaseChars : '';
    allowedchars += includesSymbols ? symbolChars : '';
    allowedchars += includesNumbers ? numberChars : '';

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allowedchars.length);
        password += allowedchars[randomIndex];
    }

    return password;
}
