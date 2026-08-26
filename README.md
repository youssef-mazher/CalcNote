# 🧮 CalcNote

### Learn. Calculate. Organize.

**CalcNote** is a Flask-based study workspace designed to bring everyday calculations, physics tools, and personal study notes together in one focused application.

It was created as my **CS50x Final Project**, with the goal of building something practical rather than a collection of disconnected demonstrations. CalcNote combines a simple note-management system with interactive calculation tools, user accounts, and a SQLite database.

---

## ✨ Features

### 📝 Personal Notes

CalcNote provides a simple workspace for creating and managing study notes.

- Create new notes
- Edit existing notes
- Delete notes
- Organize notes by category
- Store notes for the authenticated user
- Track creation and update times

Each user's notes are associated with their account, keeping the application organized around individual users.

### 🧮 General Calculator

The application includes an interactive calculator for performing common mathematical calculations directly in the browser.

The calculator interface is handled with JavaScript so calculations can happen interactively without requiring a server request for every operation.

### ⚛️ Physics Calculators

CalcNote also includes dedicated physics calculation tools. Each calculator presents the relevant inputs and formula, accepts the required values, and displays the calculated result.

The physics tools are implemented with JavaScript and integrated into the Flask application through the web interface.

### 🔐 User Authentication

Users can register and log in to their own CalcNote account.

The application uses Flask sessions to maintain authentication and stores password hashes rather than plain-text passwords.

Authenticated routes are protected so users can access their own study workspace.

### 🗃️ SQLite Database

CalcNote uses SQLite for persistent data storage.

The database contains separate structures for users and notes, with notes linked to their corresponding user through a foreign-key relationship.

---

## 🖥️ Application Preview

> Screenshots will be added here after the final UI walkthrough.

### 🔐 Authentication

_Show the login or registration page here._

### 📝 Notes Workspace

_Show the main notes/dashboard page here._

### 🧮 Calculator

_Show the general calculator here._

### ⚛️ Physics Tools

_Show one of the physics calculator pages here._

---

## 🛠️ Built With

| Technology | Purpose |
|---|---|
| **Python** | Core application logic |
| **Flask** | Web application framework |
| **SQLite** | Database and persistent storage |
| **JavaScript** | Interactive calculator functionality |
| **HTML** | Page structure and templates |
| **CSS** | User interface and styling |

---

## 📂 Project Structure

```text
CalcNote/
│
├── app.py
├── helpers.py
├── calcNote.db
│
├── static/
│   ├── calculator.js
│   ├── physics.js
│   └── styles.css
│
└── templates/
    ├── calculator.html
    ├── create_note.html
    ├── edit_note.html
    ├── index.html
    ├── layout.html
    ├── login.html
    ├── physics.html
    └── register.html
```

### `app.py`

Contains the main Flask application, routes, authentication flow, note-management functionality, database interactions, and application configuration.

### `helpers.py`

Contains helper functionality used by the Flask application, including authentication-related support.

### `static/calculator.js`

Provides the client-side logic for the general calculator.

### `static/physics.js`

Contains the JavaScript logic used by the physics calculators and their interactive calculations.

### `static/styles.css`

Contains the styling that gives CalcNote its visual identity and responsive interface.

### `templates/`

Contains the Jinja/HTML templates used to render the application's pages, including authentication, notes, calculator, and physics views.

---

## 🗄️ Database Design

CalcNote uses SQLite to keep the application lightweight and easy to run.

The main data model consists of:

```text
users
├── id
├── username
└── hash

notes
├── id
├── user_id
├── title
├── content
├── category
├── created_at
└── updated_at
```

The `user_id` field connects notes to their owner, allowing the application to retrieve the appropriate notes for an authenticated user.

The public version of the database is intended to contain the database structure without personal or test account data.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have:

- Python 3
- Flask
- SQLite support
- A modern web browser

### Installation

Clone the repository:

```bash
git clone https://github.com/youssef-mazher/CalcNote.git
cd CalcNote
```

Install the required Python packages:

```bash
pip install flask
```

If your environment contains a `requirements.txt` file, install the dependencies with:

```bash
pip install -r requirements.txt
```

### Run the application

Start the Flask development server:

```bash
flask run
```

Then open the local URL provided by Flask in your browser.

---

## 🔎 How CalcNote Works

When a user opens CalcNote, they can create an account or sign in to an existing one.

After authentication, the user can manage personal study notes and access the calculator tools.

The note functionality communicates with the SQLite database through Flask, while the interactive calculators primarily use JavaScript in the browser.

This separation keeps the application simple:

```text
                    ┌───────────────────┐
                    │   User Interface  │
                    │ HTML + CSS + JS    │
                    └─────────┬─────────┘
                              │
                              ▼
                    ┌───────────────────┐
                    │      Flask        │
                    │   Python Backend   │
                    └─────────┬─────────┘
                              │
                              ▼
                    ┌───────────────────┐
                    │      SQLite       │
                    │ Users + Notes     │
                    └───────────────────┘
```

---

## 💡 Why I Built CalcNote

I wanted my final project to combine several concepts I had learned throughout CS50x into one application that could actually be useful.

Instead of building only a calculator or only a note-taking application, I decided to combine both ideas into a study-oriented workspace.

The project allowed me to work with Flask routing, authentication, sessions, SQLite databases, SQL queries, Jinja templates, HTML, CSS, and JavaScript while also thinking about how separate features can work together as one coherent application.

Building CalcNote also gave me experience moving from individual programming exercises toward designing a complete web application with multiple pages, persistent data, user-specific content, and interactive front-end functionality.

---

## 🎥 CS50x Video Demo

**Video Demo:** _[Youtube Video](https://youtu.be/65QfKFIqwpM)_

The video demonstrates the main functionality of CalcNote, including authentication, note management, the general calculator, and the physics tools.

---

## 🎓 CS50x Final Project

CalcNote was developed as my final project for **CS50x**.

The project brings together concepts and technologies covered throughout the course while allowing me to explore additional implementation and design decisions independently.

---

## 👨‍💻 Author

**Youssef Mazher**

Software Engineering student and aspiring data analyst interested in building practical software and learning through projects.

---

## 📌 Future Improvements

Possible future improvements include:

- More physics formulas and calculators
- Improved search and filtering for notes
- Rich-text note editing
- Additional calculator modes
- More detailed user settings
- Improved mobile responsiveness
- Additional visualizations for mathematical and physics concepts

---

### ⭐ Thanks for checking out CalcNote!

If you found the project interesting, feel free to explore the code and see how the different parts of the application work together.
