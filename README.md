
# ForwardCircuit Technologies

A modern, responsive company website developed for ForwardCircuit Technologies using Django.

🌐 **Live Website:** https://forwardcircuit.co.zw

## Overview

ForwardCircuit Technologies provides software engineering, data analytics, artificial intelligence, mobile application development and business automation solutions.

This project showcases a Django-powered corporate website designed to present the company's services, products, portfolio and contact information.

## Technologies Used

- Python
- Django 5.2
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Font Awesome
- GSAP
- WhiteNoise
- SQLite

## Features

- Responsive company website
- Dynamic navigation
- Services and products showcase
- Portfolio presentation
- Contact form with Django backend
- Email notifications using Gmail SMTP
- Custom 404 error page
- SEO metadata and structured data
- Floating WhatsApp contact button
- WhiteNoise static file management
- Production deployment using cPanel and Passenger

## Project Structure

```text
forwardcircuit/
├── config/
├── core/
├── static/
├── templates/
├── requirements.txt
└── manage.py
```

## Local Installation

1. Clone the repository.

```bash
git clone https://github.com/jimnaught/forwardcircuit-website.git
```

2. Enter the project directory.

```bash
cd forwardcircuit-website
```

3. Create and activate a virtual environment.

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

4. Install dependencies.

```bash
pip install -r requirements.txt
```

5. Configure your environment variables using `.env.example`.

6. Run migrations.

```bash
python manage.py migrate
```

7. Start the development server.

```bash
python manage.py runserver
```

## Deployment

The website is deployed using cPanel Python Application Setup, Passenger WSGI and WhiteNoise.

## Author

ForwardCircuit Technologies

## License

All rights reserved. See the repository license and usage terms.



## Screenshots

### Homepage

![ForwardCircuit Homepage](docs/screenshots/homepage.png)

### Services

![ForwardCircuit Services](docs/screenshots/services.png)

### Portfolio

![ForwardCircuit Portfolio](docs/screenshots/portfolio.png)

### Contact and Footer

![ForwardCircuit Contact and Footer](docs/screenshots/contact-footer.png)
