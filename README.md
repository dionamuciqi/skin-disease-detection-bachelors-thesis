# Skin Cancer Detection using Deep CNN

## Overview

Skin Cancer Detection is a full-stack AI-powered web application designed to classify different types of skin lesions using a Deep Convolutional Neural Network (CNN).

The system integrates a modern web interface with a machine learning service to provide an end-to-end automated skin cancer detection workflow. The application combines frontend technologies, backend APIs, database management, and a trained deep learning model into a modular architecture.

---

## Features

- User registration and authentication
- Secure JWT-based session management
- Image upload for skin lesion analysis
- Multi-class skin lesion classification using CNN
- Test result storage and history tracking
- Option to share results with doctors
- RESTful API integration
- Responsive user interface built with React and Tailwind CSS

---

## Tech Stack

### Frontend
- React
- Tailwind CSS
- Axios

### Backend (Main API)
- Node.js
- Express.js
- MongoDB
- JWT Authentication

### Machine Learning Service
- Python
- TensorFlow
- Keras
- Flask

---

## Project Structure

```
skin-cancer-detection/
│
├── frontend/          # React + Tailwind client application
├── backend/           # Express + MongoDB REST API
├── flask-backend/     # CNN prediction service (Flask)
├── screenshots/       # System architecture diagram
└── README.md
```

Each module contains its own detailed setup and run instructions:

- frontend/README.md
- backend/README.md
- flask-backend/README.md

---

## System Architecture

![High Level Design](screenshots/diagram.png)

### Application Workflow

1. The user uploads a skin lesion image through the React frontend.
2. The Express backend manages authentication and data storage.
3. The image is forwarded to the Flask-based ML service.
4. The trained CNN model processes the image and returns prediction results.
5. The results are stored in MongoDB and displayed to the user.

---

## Deployment

Cloud deployment for:
- Frontend
- Backend
- Machine Learning Service

Deployment details and live demo link will be added after production hosting.



## License

This project is developed for educational and research purposes.