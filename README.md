# 💊 ABC Pharmacy Website

A simple multi-page pharmacy website built using **HTML, CSS, and JavaScript**.  
Designed for beginners — every file is separate and easy to understand.

---

## 📁 Project Files

```
abc_pharmacy/
│
├── index.html       → Home page
├── about.html       → About pharmacy + branch details
├── register.html    → Customer registration form
├── medicines.html   → Medicine list (pharmacy only)
├── order.html       → Order management (pharmacy only)
├── feedback.html    → Feedback form
│
├── style.css        → Styling for all pages (shared)
│
├── greeting.js      → Time-based greeting bar (shared)
├── register.js      → Auto User ID + form validation
├── medicines.js     → Password lock + add medicine to table
├── order.js         → Password lock + add order to table
└── feedback.js      → Feedback form submit handler
```

---

## 🌐 Pages Overview

| Page | File | Who Can Use |
|------|------|-------------|
| Home | `index.html` | Everyone |
| About | `about.html` | Everyone |
| Register | `register.html` | Customers only |
| Medicines | `medicines.html` | Pharmacy only (password protected) |
| Order | `order.html` | Pharmacy only (password protected) |
| Feedback | `feedback.html` | Everyone |

---

## 🚀 How to Open the Project

### Option 1 – VS Code + Live Server (Recommended)
1. Open **VS Code**
2. Click `File` → `Open Folder` → select the `abc_pharmacy` folder
3. Install the **Live Server** extension (if not already installed)
   - Go to Extensions → search **Live Server** → click Install
4. Right-click `index.html` → click **Open with Live Server**
5. The website opens in your browser at `http://127.0.0.1:5500`

### Option 2 – Direct Browser
1. Open the `abc_pharmacy` folder
2. Double-click `index.html`
3. It opens directly in your browser

> ⚠️ Some JavaScript features (like greeting) work better with Live Server.

---

## ✨ Features

### 🕐 Time-Based Greeting
A greeting bar appears at the top of every page based on the current time:

| Time | Message |
|------|---------|
| 5 AM – 12 PM | Good Morning! |
| 12 PM – 5 PM | Good Afternoon! |
| 5 PM – 9 PM | Good Evening! |
| 9 PM – 5 AM | Good Night! |

---

### 🪪 Auto User ID (Register Page)
- Type your **Full Name** first
- Click the **Generate ID** button
- A unique User ID is created automatically
- Example: Name = `Ramesh` → ID = `RAM4521`

---

### ✅ Registration Validation
The registration form checks all fields before submitting:

| Field | Rule |
|-------|------|
| Full Name | Cannot be empty |
| User ID | Letters and numbers only |
| Email | Must contain `@` and `.` |
| Phone | Must be exactly 10 digits |
| Date of Birth | Must be selected |
| Gender | Must select one option |
| Password | Minimum 6 characters |
| Confirm Password | Must match Password |
| Address | Cannot be empty |

- Red border appears on wrong fields
- Error message shown below each wrong field
- Green success box shown on successful registration

---

### 🔒 Pharmacy Password Protection
The **Medicines** and **Order** pages are locked with a password.

```
Password: pharma@123
```

- Enter the password and click **Unlock**
- You can also press **Enter** to unlock
- Click **Lock Page** to lock it again

---

## 🎨 Design

- **Color Theme:** Blue (`#2e86c1`) and Dark Navy (`#1a3a5c`)
- **Background:** Light blue (`#eaf4fb`)
- **Font:** Arial (standard, beginner-friendly)
- All pages share one `style.css` file

---

## 📋 How Each JavaScript File Works

### `greeting.js`
- Gets the current hour using `new Date().getHours()`
- Shows a different message based on the time
- Runs on every page

### `register.js`
- `generateUserId()` — takes first 3 letters of name + 4 digits from timestamp
- On form submit — checks every field one by one
- Shows `.show` class on error messages if a field is wrong

### `medicines.js`
- `checkPassword()` — compares entered password with `pharma@123`
- If correct — hides the lock screen, shows the medicine form
- On form submit — reads all fields and adds a new row to the table

### `order.js`
- Same password logic as `medicines.js`
- On form submit — adds a new row to the orders table

### `feedback.js`
- On form submit — shows a green success message
- Hides the message after 4 seconds using `setTimeout`

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and content |
| CSS3 | Styling, layout, colors |
| JavaScript | Interactivity, validation, password lock |

> No frameworks, no libraries — pure beginner-level HTML, CSS, and JS only.

---

## 📞 Contact Info (Sample Data)

- **Email:** abcpharmacy@gmail.com
- **Phone:** +91 79230 23038
- **Branches:** Bangalore, Mysore, Hubli, Mangalore

---

## 👨‍💻 Notes for Beginners

- All files are in **one folder** — do not move them separately
- `style.css` must stay in the same folder as all HTML files
- Each `.js` file is linked at the **bottom** of its HTML page using `<script src="..."></script>`
- The greeting bar needs the `<div id="greeting-bar"></div>` in every HTML file
- Pharmacy password is stored in `medicines.js` and `order.js` — you can change it there

---

*Built as a beginner web development project — 2026*
