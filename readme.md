# Smart Quote Generator

A modern Django web application that generates inspirational quotes using the DummyJSON Quotes API with a built-in Django JSON fallback endpoint. It features an editorial light/dark UI, session quote history, one-click clipboard copying, PNG quote card downloads, keyboard shortcuts, toast notifications, and responsive design.

---

## Features

- **Random Quote Generation:** Fetches fresh inspirational quotes from the DummyJSON Quotes API with automatic fallback to Django's `/api/quote/` endpoint.
- **Session Quote History:** Step back to previously generated quotes using the **Previous** button.
- **Copy to Clipboard:** Copies both the quote and its author with one click and shows toast confirmation.
- **Download PNG Quote Card:** Exports the active quote as a styled `1200x675` PNG card matching your current light or dark theme.
- **Light & Dark Mode:** Theme toggle persisted in browser `localStorage`.
- **Keyboard Shortcuts:** `N` (New), `P` (Previous), `C` (Copy), `D` (Download Card), and `T` (Toggle Theme).
- **About & Developer Section:** Includes project overview, technology stack badges, and developer profile.
- **Responsive Design:** Adapts cleanly across desktop and mobile viewports.

---

## Tech Stack

### Backend
- Django
- WhiteNoise
- Gunicorn

### Frontend
- HTML5
- CSS3 (CSS Variables, Frosted Glass UI, Fraunces & Plus Jakarta Sans typography)
- JavaScript (Fetch API, HTML5 Canvas export, Local Storage, Keyboard Shortcuts)

### API
- DummyJSON Quotes API (`https://dummyjson.com/quotes/random`)
- Local Django fallback endpoint (`/api/quote/`)

### Deployment & Version Control
- Render
- Git & GitHub

---

## Project Structure

```text
quote_project/
│
├── quote_project/
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── quotes/
│   ├── migrations/
│   │   └── __init__.py
│   ├── static/
│   │   ├── Smart Quote Generator.png
│   │   └── quotes/
│   │       ├── script.js
│   │       └── style.css
│   ├── templates/
│   │   └── quotes/
│   │       └── index.html
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── tests.py
│   ├── urls.py
│   └── views.py
│
├── manage.py
├── Procfile
├── readme.md
└── requirements.txt
```

---

## Installation & Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/charanepuri/django-smart-quote-generator.git
cd django-smart-quote-generator
```

### 2. Create & Activate Virtual Environment

```bash
python -m venv venv
```

**Windows:**
```bash
venv\Scripts\activate
```

**macOS / Linux:**
```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run Server

```bash
python manage.py runserver
```

Open `http://127.0.0.1:8000/` in your browser.

---

## Running Tests & Checks

```bash
python manage.py check
python manage.py test
```

---

## Production Deployment (Render)

Set the following environment variables on your hosting platform:

- `DEBUG=False`
- `SECRET_KEY=<your-strong-random-secret-key>`

Build & start commands:

```bash
pip install -r requirements.txt && python manage.py collectstatic --noinput
```

```bash
gunicorn quote_project.wsgi
```

---

## Documentation & Links

- **GitHub Repository:** https://github.com/charanepuri/django-smart-quote-generator
- **Documentation:** https://drive.google.com/file/d/1U4-_Wd5CGDeLSvkLILivz8uRg6nU-Q0C/view?usp=sharing

---

## Author

**Charan Teja Epuri**

- **GitHub:** https://github.com/charanepuri
- **LinkedIn:** https://www.linkedin.com/in/charan-teja-972aa9231
- **Portfolio:** https://portfolio-site-django.onrender.com/

---

## License

This project is created for educational and portfolio purposes.
