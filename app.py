from cs50 import SQL
from flask import Flask, render_template, redirect, request, session, flash
from flask_session import Session
from werkzeug.security import check_password_hash, generate_password_hash
from helpers import login_required

app = Flask(__name__)

# Configure session
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
Session(app)

# Database
db = SQL("sqlite:///calcNote.db")

@app.route("/")
@login_required
def index():
    notes = db.execute(
        """
        SELECT *
        FROM notes
        WHERE user_id = ?
        ORDER BY updated_at DESC
        """,
        session["user_id"]
    )

    return render_template("index.html", notes=notes)

@app.route("/notes/create", methods=["GET", "POST"])
@login_required
def create_note():
    if request.method == "POST":
        title = request.form.get("title")
        content = request.form.get("content")
        category = request.form.get("category")
        # Validate title & content
        if not title:
            flash("Please enter a title.", "error")
            return redirect("/notes/create")
        if not content:
            flash("Please enter some content.", "error")
            return redirect("/notes/create")
        # Save note
        db.execute(
        """
        INSERT INTO notes (user_id, title, content, category)
        VALUES (?, ?, ?, ?)
        """,
        session["user_id"],
        title,
        content,
        category
        )

        flash("Note created successfully!", "success")

        return redirect("/")

    return render_template("create_note.html")

@app.route("/notes/edit/<int:note_id>", methods=["GET", "POST"])
@login_required
def edit_note(note_id):

    # Get the note if it belongs to the logged_in user
    rows = db.execute(
        """
        SELECT * FROM notes
        WHERE id = ? AND user_id = ?
        """,
        note_id,
        session["user_id"]
    )

    if len(rows) != 1:
        flash("Note not found", "error")
        return redirect("/")
    note = rows[0]
    if request.method == "POST":
        title = request.form.get("title")
        category = request.form.get("category")
        content = request.form.get("content")
        if not title:
            flash("Please enter a title.", "error")
            return redirect(f"/notes/edit/{note_id}")
        if not content:
            flash("Please enter some content.", "error")
            return redirect(f"/notes/edit/{note_id}")
        # Update note's database
        db.execute(
        """
        UPDATE notes
        SET title = ?, content = ?, category = ?,
        updated_at = CURRENT_TIMESTAMP
        WHERE id = ? AND user_id = ?
        """,
        title,
        content,
        category,
        note_id,
        session["user_id"]
        )

        flash("Note updated successfully!", "success")
        return redirect("/")

    return render_template("edit_note.html", note=note)

@app.route("/notes/delete/<int:note_id>", methods=["POST"])
@login_required
def delete_note(note_id):
    result = db.execute(
    """
    DELETE FROM notes
    WHERE id = ? AND user_id = ?
    """,
    note_id,
    session["user_id"]
    )

    if result == 0:
        flash("Note not found.", "error")
    else:
        flash("Note deleted successfully!", "success")

    return redirect("/")

@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        username = request.form.get("username")
        password = request.form.get("password")
        confirmation = request.form.get("confirmation")
        # Validate input
        if not username:
            flash("Please enter a username.", "error")
            return redirect("/register")
        if not password:
            flash("Please enter a password.", "error")
            return redirect("/register")
        if not confirmation:
            flash("Please confirm your password.", "error")
            return redirect("/register")
        # Check passwords
        if password != confirmation:
            flash("Passwords do not match.", "error")
            return redirect("/register")
        # Hash password
        password_hash = generate_password_hash(password)
        # Insert user
        try:
            db.execute(
                "INSERT INTO users (username, hash) VALUES (?, ?)",
                username,
                password_hash
            )
        except Exception:
            flash("This username is already taken.", "error")
            return redirect("/register")

        flash("Account created successfully!", "success")
        return redirect("/login")

    return render_template("register.html")

@app.route("/login", methods=["GET", "POST"])
def login():

    # Forget any previous user
    session.clear()

    if request.method == "POST":
        username = request.form.get("username")
        password = request.form.get("password")

        # Validate password
        if not username:
            flash("Please enter a username.", "error")
            return redirect("/login")
        if not password:
            flash("Please enter a password.", "error")
            return redirect("/login")
        # Find user
        rows = db.execute(
            "SELECT * FROM users WHERE username = ?",
            username
        )

        # Check username and password
        if len(rows) != 1 or not check_password_hash(
            rows[0]["hash"],
            password
        ):
            flash("Invalid username and/or password", "error")
            return redirect("/login")

        # Remember logged_in user
        session["user_id"] = rows[0]["id"]

        return redirect("/")

    return render_template("login.html")

@app.route("/logout")
def logout():
    session.clear()
    return redirect("/login")


# Calculator part

@app.route("/calculator")
@login_required
def calculator():
    return render_template("calculator.html")

# physics part

@app.route("/physics")
@login_required
def phy_calculator():
    return render_template("physics.html")
