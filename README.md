# 🔐 Password Strength Analyzer & Checker (JavaScript)

## 📌 Overview

This project is a simple **Password Strength Analyzer** written in JavaScript.
It evaluates a list of passwords and classifies each one based on predefined security rules.

The goal of this project is to demonstrate:

* Basic **JavaScript logic (if / else conditions)**
* Use of **loops**
* Applying **Regular Expressions (Regex)** for validation
* Understanding **password security concepts**

---

## ⚙️ How It Works

The script loops through an array of passwords and checks for the following criteria:

* ✅ Contains **uppercase letters**
* ✅ Contains **numbers**
* ✅ Contains **special characters**
* ✅ Meets **minimum length requirements**

Based on these checks, each password is categorized into one of the following levels:

---

## 🧠 Password Strength Rules

| Strength Level  | Conditions                                                    |
| --------------- | ------------------------------------------------------------- |
| **Strong** 💪   | Length > 8, contains uppercase, number, and special character |
| **Medium** ⚖️   | Length ≥ 8, contains uppercase and number                     |
| **Weak** ⚠️     | Length < 8, contains uppercase                                |
| **Very Weak** ❌ | Length ≤ 8 (does not meet above conditions)                   |

---

## 💻 Code Example

```javascript
for (let YourPassword of passwords) {
  let hasUppercase = /[A-Z]/.test(YourPassword);
  let hasNumber = /\d/.test(YourPassword);
  let hasSpecialChar = /[^A-Za-z0-9]/.test(YourPassword);

  if (YourPassword.length > 8 && hasUppercase && hasNumber && hasSpecialChar) {
    console.log(`${YourPassword}  --->  Strong Strength Password`);
  } else if (YourPassword.length >= 8 && hasUppercase && hasNumber) {
    console.log(`${YourPassword}  --->  Medium Strength Password`);
  } else if (YourPassword.length < 8 && hasUppercase) {
    console.log(`${YourPassword}  --->  Weak Strength Password`);
  } else if (YourPassword.length <= 8) {
    console.log(`${YourPassword},  --->  Very Weak Strength Password`);
  } else {
    console.log(`${YourPassword},  --->  No condition applies`);
  }
}
```

---

## 🚀 How to Run

1. Make sure you have **Node.js** installed
2. Save the file as `index.js`
3. Run the script:

```bash
node index.js
```

---

## 🎯 Learning Objectives

* Understand how password validation works
* Practice writing clean conditional logic
* Learn how to use Regex in real scenarios
* Build a foundation for **security-focused coding**

---

## 🔒 Security Note

This project is for **learning purposes only**.
Real-world password validation systems use more advanced techniques such as:

* Hashing algorithms (e.g., bcrypt)
* Salting
* Rate limiting
* Multi-factor authentication (MFA)

---

## 👨‍💻 Author

**Mario Sherif**
Backend Developer & Cybersecurity Enthusiast
