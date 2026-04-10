//All passwords in Database for example.
let passwords = [
  "password",
  "MySecurePass123",
  "admin",
  "CyberSecurity2026",
  "123",
  "$y$j9T$MuoeRRdqEQn9USQNSJoA$TT5uDOgU/VFNNHAzzpS9hWMEFnXnhldqpfwJ3423To",
  "$y$j9T$mZ6gIEE39FFivtUMFG718$RQ7RKnabTiEPP7xv5OVMc6UuwCROZWBZlB0rEvamB",
  "iEPP7xv5OVMc6UuwCROZ",
  "$y$j9T$mZ6gIEE39FFivtUMFG718",
  "VFNNHAzzpS9hWMEFnXnhldqpfwJ3423To",
  "passsec",
  "catlyin",
  "bigbooks",
  "Mario",
  "mario",
  "123456789"
];

for (let YourPassword of passwords) {
  let hasUppercase = /[A-Z]/.test(YourPassword);
  let hasNumber = /\d/.test(YourPassword);
  let hasSpecialChar = /[^A-Za-z0-9]/.test(YourPassword);

  //If the password has more than 8 characters, & has upper case & has number & has special char it is considered a Strong password.
  if (YourPassword.length > 8 && hasUppercase && hasNumber && hasSpecialChar) {
    console.log(`${YourPassword}  --->  Strong Strength Password`);
  }

  //If the password has 8 or more characters, & has upper case & has number it is a Medium password.
  else if (YourPassword.length >= 8 && hasUppercase && hasNumber) {
    console.log(`${YourPassword}  --->  Medium Strength Password`);
  }

  //If the password fewer than 8 characters, & has upper case it is a Weak password.
  else if (YourPassword.length < 8 && hasUppercase) {
    console.log(`${YourPassword}  --->  Weak Strength Password`);
  }

  //If the password Less than or equal to 8 characters, it is considered a Very Weak password.
  else if (YourPassword.length <= 8) {
    console.log(`${YourPassword},  --->  Very Weak Strength Password`);
  } else {
    console.log(`${YourPassword},  --->  No condition applies`);
  }
}
