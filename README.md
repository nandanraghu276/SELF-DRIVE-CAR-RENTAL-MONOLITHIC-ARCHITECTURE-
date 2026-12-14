# 🚗 Car Rental Management System

A full-stack car rental platform built using **Java, Spring Boot, React.js, and MySQL**, designed to simplify vehicle management, bookings, and rental operations, with planned AI-powered vehicle damage intelligence and customer support.

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Project Objectives](#-project-objectives)
- [User Roles](#-user-roles)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Application Workflow](#-application-workflow)
- [Backend Architecture](#-backend-architecture)
- [Database](#-database)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Planned AI Features](#-planned-ai-features)
- [Installation and Setup](#-installation-and-setup)
- [Future Enhancements](#-future-enhancements)

## 🎯 Project Overview

The Car Rental Management System is a web-based application that provides a centralized platform for managing rental vehicles and booking operations.

The application consists of a React.js frontend and a Java Spring Boot backend, with MySQL as its database.

It aims to provide an organized and efficient rental experience through vehicle management, booking validation, availability checking, and automated rental price calculation.

## ❓ Problem Statement

Traditional vehicle rental operations can involve manual booking management, availability verification, vehicle inspection, and rental cost calculations.

These processes can lead to:
- Time-consuming booking operations.
- Errors in vehicle availability management.
- Manual rental price calculations.
- Difficulty tracking vehicle condition.
- Delays in customer support.

This project aims to simplify these operations through a centralized software solution.

## 🎯 Project Objectives

- Develop a full-stack car rental application.
- Implement RESTful APIs using Spring Boot.
- Manage application data using MySQL.
- Implement secure user authentication.
- Automate vehicle availability validation.
- Calculate rental prices based on rental duration.
- Explore AI-powered vehicle inspection and customer assistance.

## 👥 User Roles

### Customer
- Register and log in.
- Explore available vehicles.
- View vehicle details.
- Submit rental booking requests.
- Manage rental-related activities.

### Admin / Rental Manager
- Manage vehicle information.
- Add, update, and delete vehicles.
- Monitor vehicle availability.
- Manage rental operations.

*Role-specific permissions depend on the implemented authorization rules.*

## ✨ Key Features

- User Registration and Authentication.
- JWT-Based Authentication.
- Vehicle Management (CRUD Operations).
- Vehicle Availability Checking.
- Car Booking Management.
- Pickup and Return Date Validation.
- Automatic Rental Price Calculation.
- Email and OTP Functionality.
- Customer Reviews and Ratings.
- RESTful API Integration.
- MySQL Database Integration.

## 🏗️ System Architecture

The application follows a client-server architecture with a layered backend.

```mermaid
flowchart TD
    U[Customer / Admin] --> FE[React.js Frontend]
    FE -->|HTTP / REST APIs| BE[Spring Boot Backend]
    BE --> C[Controller Layer]
    C --> S[Service Layer]
    S --> R[Repository Layer]
    R --> DB[(MySQL Database)]
    BE --> JWT[JWT Authentication]
    BE --> EMAIL[Email / OTP Services]
```

### Architecture Components

**Frontend – React.js**
- User interface and components.
- User interactions.
- API communication.
- Displaying vehicle and booking information.

**Backend – Spring Boot**
- REST API endpoints.
- Business logic and validation.
- Authentication and authorization.
- Database communication.

**Database – MySQL**
- Vehicle records.
- User information.
- Booking information.
- Review information.

## 🔄 Application Workflow

1. User interacts with the React.js frontend.
2. Frontend sends an HTTP request to the backend.
3. Spring Boot Controller receives the request.
4. Service Layer processes business logic.
5. Repository Layer communicates with MySQL.
6. Backend returns the response.
7. Frontend displays the result.

### Car Booking Workflow

1. Customer selects a vehicle.
2. Customer enters pickup and return dates.
3. Backend validates the dates.
4. System checks vehicle availability.
5. Rental duration is calculated.
6. Total rental cost is calculated.
7. Booking operation is processed according to the booking workflow.

## ⚙️ Backend Architecture

The backend follows a layered architecture:

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and responses |
| Service | Implements business logic |
| Repository | Performs database operations |
| Entity | Represents database models |

**Request Flow:**

`Client → Controller → Service → Repository → Database`

**Response Flow:**

`Database → Repository → Service → Controller → Client`

## 🗄️ Database

The application uses MySQL with Spring Data JPA and Hibernate.

Main implemented entities include:

- **AppUser:** User information and authentication.
- **Car:** Vehicle information and availability.
- **Booking:** Rental booking information.
- **Review:** Customer reviews.

Entity relationships and complete schema details can be documented alongside future database updates.

## 💻 Technology Stack

| Category | Technology |
|---|---|
| Language | Java |
| Backend Framework | Spring Boot |
| Frontend | React.js |
| Database | MySQL |
| ORM | Hibernate |
| Data Access | Spring Data JPA |
| Security | Spring Security, JWT |
| API | REST APIs |
| Email | Spring Mail |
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
│   │   │   └── resources/
│   │   │       ├── application-example.properties
│   │   │       ├── static/
│   │   │       └── templates/
│   │   └── test/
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

## 🤖 Planned AI Features

### 1. AI-Powered Vehicle Damage Intelligence

**Problem:** Manual vehicle inspection can make identifying and documenting vehicle damage difficult.

**Proposed Workflow:**
1. Capture vehicle images during pickup.
2. Capture vehicle images during return.
3. Submit both images for AI-based image analysis.
4. Identify potential scratches, dents, and visible damage.
5. Compare vehicle condition before and after rental.
6. Generate a damage comparison report.

**Objective:** Improve vehicle inspection transparency and reduce disputes.

### 2. AI-Powered Customer Support Chatbot

**Problem:** Customers may need assistance with vehicle selection, booking, and rental-related questions.

**Proposed Workflow:**
1. Customer opens the chatbot.
2. Customer submits a question.
3. Backend processes the request.
4. AI service generates a relevant response.
5. Chatbot displays the response.

**Objective:** Improve customer support and provide faster assistance.

## 🚀 Installation and Setup

### Prerequisites

- Java JDK
- Node.js and npm
- MySQL Server
- Git

### 1. Clone Repository

```bash
git clone https://github.com/ay9616790-source/car-rental-management-system.git
cd car-rental-management-system
```

### 2. Database Setup

Create the MySQL database:

```sql
CREATE DATABASE car_rental_db;
```

### 3. Backend Setup

Navigate to the backend:

```bash
cd car-rental-backend
```

Create your local `application.properties` using `application-example.properties` as a reference.

Configure your own:
- MySQL username and password.
- Email credentials.
- Other required environment-specific settings.

Run the backend on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

### 4. Frontend Setup

Open another terminal:

```bash
cd car-rental-frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔮 Future Enhancements

- AI-Based Vehicle Damage Detection.
- AI-Powered Customer Support Chatbot.
- Online Payment Integration.
- Advanced Vehicle Search and Filtering.
- Booking Notifications.
- Enhanced Rental Analytics.

## 👨‍💻 Author

Developed as a full-stack software engineering project using Java Spring Boot, React.js, and MySQL.

**GitHub Repository:** [Car Rental Management System](https://github.com/ay9616790-source/car-rental-management-system)

---

⭐ If you find this project interesting, consider giving the repository a star!