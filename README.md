# 🚗 Car Rental Management System

A full-stack Car Rental Management System built using **Java, Spring Boot, React.js, and MySQL**. The platform simplifies vehicle management, rental bookings, availability tracking, and rental price calculation through a centralized web application.

The project follows a layered backend architecture and provides secure authentication, RESTful APIs, and database-driven rental operations. Future enhancements include AI-powered vehicle damage analysis and an intelligent customer support chatbot.

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Project Objectives](#-project-objectives)
4. [User Roles](#-user-roles)
5. [Key Features](#-key-features)
6. [System Architecture](#-system-architecture)
7. [Application Workflow](#-application-workflow)
8. [Backend Architecture](#-backend-architecture)
9. [Database Design](#-database-design)
10. [REST API Documentation](#-rest-api-documentation)
11. [Technology Stack](#-technology-stack)
12. [Project Structure](#-project-structure)
13. [Planned AI Integrations](#-planned-ai-integrations)
14. [Installation and Setup](#-installation-and-setup)
15. [Future Enhancements](#-future-enhancements)
16. [Contributing](#-contributing)
17. [Author](#-author)

---

## 🎯 Project Overview

The Car Rental Management System is a web-based platform designed to digitize and simplify vehicle rental operations.

It provides a centralized interface where customers can explore vehicles, check availability, and submit rental booking requests, while administrators can manage vehicle information and monitor rental activities.

The application consists of:

- **Frontend:** React.js for the user interface.
- **Backend:** Java Spring Boot for business logic and REST APIs.
- **Database:** MySQL for persistent data storage.
- **Security:** Spring Security and JWT-based authentication.

The primary objective is to provide a structured, secure, and user-friendly vehicle rental experience.

## ❓ Problem Statement

Traditional car rental operations often involve manual vehicle management, booking verification, rental price calculations, and vehicle inspections.

These processes can result in:

- Time-consuming booking management.
- Incorrect vehicle availability information.
- Errors in rental price calculations.
- Difficulty maintaining vehicle inspection records.
- Delayed customer assistance.
- Inefficient management of rental operations.

This project addresses these challenges by introducing a centralized software solution that automates important rental management operations.

## 🎯 Project Objectives

- Develop a full-stack vehicle rental management application.
- Build RESTful APIs using Spring Boot.
- Implement secure user authentication and authorization.
- Manage vehicles and rental information using MySQL.
- Validate pickup and return dates.
- Implement vehicle availability checking.
- Automate rental price calculations.
- Maintain customer reviews and ratings.
- Explore AI-based vehicle inspection and customer support.

## 👥 User Roles

### 1. Customer

Customers can:

- Register and log in.
- Browse available rental vehicles.
- View vehicle details.
- Check vehicle availability.
- Submit rental booking requests.
- Manage rental-related activities.
- Submit reviews and ratings.

### 2. Admin / Rental Manager

Administrators can:

- Add new vehicles.
- Update vehicle information.
- Remove vehicles.
- Monitor vehicle availability.
- Manage rental operations.
- Maintain vehicle information.

*Actual access permissions depend on the implemented Spring Security authorization configuration.*

## ✨ Key Features

### Authentication and Security
- User registration and login.
- JWT-based authentication.
- Spring Security integration.
- Email and OTP functionality.

### Vehicle Management
- Add, update, view, and delete vehicles.
- Display vehicle information.
- Track vehicle availability.

### Booking Management
- Submit rental booking requests.
- Validate pickup and return dates.
- Check vehicle availability.
- Calculate rental duration.
- Calculate total rental price.

### Customer Experience
- Vehicle browsing.
- Customer reviews and ratings.
- Rental-related information.
- Email notifications and OTP functionality.

### Backend Integration
- RESTful API development.
- Spring Data JPA integration.
- Hibernate ORM.
- MySQL database integration.

---

## 🏗️ System Architecture

The application follows a client-server architecture with a layered backend design.

```mermaid
flowchart TD
    U[Customer / Admin] --> FE[React.js Frontend]
    FE -->|HTTP / REST APIs| BE[Spring Boot Backend]

    BE --> SEC[Spring Security / JWT]
    BE --> C[Controller Layer]

    C --> S[Service Layer]
    S --> R[Repository Layer]
    R --> DB[(MySQL Database)]

    BE --> EMAIL[Email / OTP Services]

    DB --> DATA[Users / Vehicles / Bookings / Reviews]
```

### Architecture Components

**Frontend – React.js**
- Provides the user interface.
- Handles user interactions.
- Communicates with backend APIs.
- Displays vehicle and booking information.

**Backend – Spring Boot**
- Handles HTTP requests.
- Implements business logic.
- Validates booking operations.
- Manages authentication and authorization.
- Communicates with the database.

**Database – MySQL**
- Stores user information.
- Maintains vehicle records.
- Stores rental booking information.
- Maintains customer review information.

**Security – Spring Security and JWT**
- Handles authentication.
- Protects secured API endpoints.
- Supports role-based access control where configured.

## 🔄 Application Workflow

### General Request Workflow

1. User interacts with the React.js frontend.
2. Frontend sends an HTTP request to the backend.
3. Spring Boot Controller receives the request.
4. Service Layer processes the business logic.
5. Repository Layer communicates with MySQL.
6. Backend generates an appropriate response.
7. Frontend displays the result.

### Car Booking Workflow

```mermaid
flowchart TD
    A[Customer Selects Vehicle] --> B[Enters Pickup and Return Dates]
    B --> C[Backend Validates Dates]
    C --> D{Dates Valid?}

    D -->|No| E[Return Validation Error]
    D -->|Yes| F[Check Vehicle Availability]

    F --> G{Vehicle Available?}
    G -->|No| H[Display Not Available]
    G -->|Yes| I[Calculate Rental Duration]

    I --> J[Calculate Rental Price]
    J --> K[Process Booking]
    K --> L[Return Booking Response]
```

The booking process is designed to validate rental dates and vehicle availability before processing a booking.

## ⚙️ Backend Architecture

The backend follows a layered architecture to maintain separation of concerns and improve code maintainability.

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and responses |
| Service | Implements business logic and validation |
| Repository | Performs database operations |
| Entity | Represents database models |
| Security | Handles authentication and authorization |

### Request Flow

`Client → Controller → Service → Repository → Database`

### Response Flow

`Database → Repository → Service → Controller → Client`

### Benefits of Layered Architecture

- Separation of concerns.
- Easier debugging and maintenance.
- Reusable business logic.
- Better code organization.
- Improved testability.

## 🗄️ Database Design

The application uses **MySQL**, integrated through Spring Data JPA and Hibernate.

### Main Entities

| Entity | Description |
|---|---|
| AppUser | Stores user information and authentication details |
| Car | Stores vehicle information and availability |
| Booking | Stores rental booking details |
| Review | Stores customer reviews and ratings |

### Proposed Entity Relationships

The following relationships should match the actual JPA entity mappings:

- AppUser → Booking: One-to-Many.
- Car → Booking: One-to-Many.
- AppUser → Review: One-to-Many.
- Car → Review: One-to-Many.

### Database Configuration

Create the database:

```sql
CREATE DATABASE car_rental_db;
```

Configure the database connection in your local `application.properties` file.

---

## 🔌 REST API Documentation

The backend exposes RESTful APIs for authentication, vehicle management, and booking operations.

The following table provides an illustrative API design. Replace endpoint names and methods with your actual controller mappings.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/verify-otp` | Verify OTP |

### Vehicle APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cars` | Retrieve all vehicles |
| GET | `/api/cars/{id}` | Retrieve vehicle details |
| POST | `/api/cars` | Add a vehicle |
| PUT | `/api/cars/{id}` | Update vehicle information |
| DELETE | `/api/cars/{id}` | Delete a vehicle |

### Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | Retrieve bookings |
| GET | `/api/bookings/{id}` | Retrieve booking details |
| PUT | `/api/bookings/{id}` | Update booking information |

*Authentication requirements, request payloads, response formats, and authorization rules should be documented according to the actual implementation.*

---

## 💻 Technology Stack

| Category | Technology |
|---|---|
| Programming Language | Java |
| Backend Framework | Spring Boot |
| Frontend | React.js |
| Database | MySQL |
| ORM | Hibernate |
| Data Access | Spring Data JPA |
| Security | Spring Security, JWT |
| API Architecture | REST APIs |
| Email Integration | Spring Mail |
| Build Tool | Maven |
| Package Manager | npm |
| Version Control | Git, GitHub |
| Backend IDE | IntelliJ IDEA |
| Frontend IDE | Visual Studio Code |

## 📁 Project Structure

```text
Car-Rental-Management-System/
│
├── car-rental-backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/carrental/backend/
│   │   │   │       ├── controller/
│   │   │   │       ├── entity/
│   │   │   │       ├── repository/
│   │   │   │       ├── service/
│   │   │   │       ├── AuthController.java
│   │   │   │       ├── AuthService.java
│   │   │   │       └── SecurityConfig.java
│   │   │   │
│   │   │   └── resources/
│   │   │       ├── application-example.properties
│   │   │       ├── static/
│   │   │       └── templates/
│   │   │
│   │   └── test/
│   │
│   └── pom.xml
│
├── car-rental-frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## 🤖 Planned AI Integrations

The project can be extended with AI-powered functionality to improve vehicle inspection and customer support.

### 1. AI-Powered Vehicle Damage Detection

**Problem:**

Manual vehicle inspections can make identifying and documenting scratches, dents, and other visible damage difficult.

**Proposed Workflow:**

1. Capture vehicle images during pickup.
2. Store the initial vehicle condition images.
3. Capture vehicle images during return.
4. Submit both sets of images to an AI-based image analysis service.
5. Detect potential scratches, dents, and visible damage.
6. Compare before-and-after vehicle conditions.
7. Generate a vehicle damage comparison report.

**Potential Technologies:**
- Python.
- FastAPI.
- Computer Vision.
- OpenCV.
- Deep Learning / Object Detection.

**Objective:**

Improve inspection transparency, maintain vehicle condition records, and help reduce disputes between customers and rental managers.

*AI damage detection is a planned enhancement and is not represented as an implemented feature.*

### 2. AI-Powered Customer Support Chatbot

**Problem:**

Customers may require assistance with vehicle selection, rental bookings, availability, and general rental-related questions.

**Proposed Workflow:**

1. Customer opens the chatbot.
2. Customer submits a question.
3. Backend forwards the request to an AI service.
4. AI service processes the request.
5. Relevant information is retrieved through authorized backend APIs when required.
6. Chatbot generates a contextual response.
7. Customer receives the response through the application.

**Potential Technologies:**
- Python / Java.
- Spring Boot.
- FastAPI.
- Large Language Models (LLMs).
- REST API integration.

**Objective:**

Improve customer experience through faster and more accessible rental assistance.

*The chatbot is a planned enhancement.*

---

## 🚀 Installation and Setup

### Prerequisites

Install the following tools before starting:

- Java JDK.
- Node.js and npm.
- MySQL Server.
- Git.
- IntelliJ IDEA.
- Visual Studio Code.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Car-Rental-Management-System
```

Replace the repository URL with your actual GitHub repository URL.

### 2. Database Setup

Open MySQL and execute:

```sql
CREATE DATABASE car_rental_db;
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd car-rental-backend
```

Create a local `application.properties` file using `application-example.properties` as a reference.

Configure your database credentials and other required application settings.

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/car_rental_db
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Configure email credentials and JWT settings according to your implementation.

Run the Spring Boot application:

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

**macOS / Linux:**

```bash
./mvnw spring-boot:run
```

Alternatively, use:

```bash
mvn spring-boot:run
```

### 4. Frontend Setup

Open another terminal:

```bash
cd car-rental-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔮 Future Enhancements

The following improvements are planned for future development:

- AI-based vehicle damage detection.
- AI-powered customer support chatbot.
- Online payment gateway integration.
- Advanced vehicle search and filtering.
- Automated booking notifications.
- Rental history and customer dashboard.
- Advanced rental analytics.
- Improved vehicle inspection management.
- Automated booking conflict prevention.

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Commit your changes.
5. Submit a pull request.

## 👨‍💻 Author

Developed as a full-stack software engineering project using Java, Spring Boot, React.js, and MySQL.

**GitHub:** https://github.com/YOUR_GITHUB_USERNAME

---

⭐ If you find this project interesting, consider giving the repository a star!
