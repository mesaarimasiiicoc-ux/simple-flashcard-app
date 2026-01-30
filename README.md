# 🎴 Simple Flashcard App

A super easy flashcard app with React + MySQL database!

---

## 📁 Project Structure

```
simple-flashcard-app/
├── backend/
│   ├── server.js         ← Express server
│   ├── package.json      ← Backend dependencies
│   └── setup.sql         ← Database setup
└── frontend/
    ├── App.js            ← React app
    ├── App.css           ← Styling
    └── package.json      ← Frontend dependencies
```

---

## 🚀 SUPER EASY SETUP (Step by Step)

### STEP 1: Setup Database (phpMyAdmin)

1. Open **phpMyAdmin** in your browser (http://localhost/phpmyadmin)
2. Click on **"SQL"** tab at the top
3. Copy and paste ALL the code from `backend/setup.sql` file
4. Click **"Go"** button
5. You should see: Database created with 3 sample flashcards! ✅

---

### STEP 2: Setup Backend

1. Open **Command Prompt** or **Terminal**
2. Navigate to backend folder:
   ```bash
   cd simple-flashcard-app/backend
   ```

3. Install packages:
   ```bash
   npm install
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. You should see:
   ```
   ✅ Connected to MySQL Database
   🚀 Server running on http://localhost:5000
   ```

**IMPORTANT: Keep this terminal window open!** ⚠️

---

### STEP 3: Setup Frontend

1. Open a **NEW** Command Prompt or Terminal window
2. Navigate to frontend folder:
   ```bash
   cd simple-flashcard-app/frontend
   ```

3. Install React and packages:
   ```bash
   npm install
   ```

4. Start React app:
   ```bash
   npm start
   ```

5. Your browser will automatically open to: http://localhost:3000

---

## ✨ How to Use

1. **View Flashcards**: You'll see 3 sample flashcards already loaded
2. **Flip Cards**: Click any flashcard to see the answer
3. **Add New**: Fill in the form at the top and click "Add Flashcard"
4. **Delete**: Click the 🗑️ button on any card to delete it

---

## 🔧 Troubleshooting

### "Cannot connect to server" error?
- Make sure the backend is running in a separate terminal
- Check that you see "Server running on http://localhost:5000"

### "Database error"?
- Open phpMyAdmin and make sure the `flashcard_db` database exists
- Make sure MySQL is running (XAMPP/WAMP should be started)

### Backend won't start?
- Make sure you ran `npm install` in the backend folder
- Check that your MySQL credentials in `server.js` are correct:
  ```javascript
  user: 'root',     // Your phpMyAdmin username
  password: '',     // Your phpMyAdmin password (usually empty)
  ```

---

## 📝 What You Need Running

For the app to work, you need **3 things running**:

1. ✅ **MySQL** (through XAMPP/WAMP)
2. ✅ **Backend Server** (Terminal 1: `npm start` in backend folder)
3. ✅ **React App** (Terminal 2: `npm start` in frontend folder)

---

## 🎯 Features

✅ Add flashcards with questions and answers
✅ Flip cards to reveal answers
✅ Delete flashcards
✅ Data saved in MySQL database
✅ Beautiful, colorful design
✅ Fully responsive

---

## 💡 Tips

- Both terminals (backend and frontend) must stay open while using the app
- All your flashcards are saved in the database
- You can check your database anytime in phpMyAdmin

---

## 🎉 That's it!

If you followed all steps, your app should be working perfectly!

**Need help?** Check the troubleshooting section above.

Enjoy studying with your flashcard app! 🚀
