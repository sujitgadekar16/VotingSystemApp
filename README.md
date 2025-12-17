# Voting System Application

A robust, full-stack electronic voting system built with a Spring Boot backend and a React (Vite) frontend. This application supports secure user authentication with varied roles (Super Admin, Company Admin, etc.), poll management, real-time vote tracking, and interactive dashboards.

## 🚀 Tech Stack

### Backend
- **Java 21**
- **Spring Boot 3.2.3**
  - Spring Security (JWT Authentication)
  - Spring Data JPA
  - Spring Validation
- **Database**: PostgreSQL
- **Tools**: Lombok, ModelMapper

### Frontend
- **React 18**
- **Vite** (Build tool)
- **Sass** (Styling)
- **Chart.js** (Data Visualization)
- **Axios** (API Communication)
- **React Router** (Navigation)

## 📋 Prerequisites

Ensure you have the following installed:
- **Java JDK 21**
- **Node.js** (v18 or higher) & **npm**
- **PostgreSQL** (running on port 5432)

## 🛠️ Setup & Installation

### 1. Database Setup
Create a PostgreSQL database named `votingsystem`.
```sql
CREATE DATABASE votingsystem;
```

### 2. Backend Setup
1. Navigate to the project root.
2. Open `src/main/resources/application.properties` and verify your database credentials:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/votingsystem
   spring.datasource.username=postgres
   spring.datasource.password=admin
   ```
3. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```
   The backend API will start on `http://localhost:8080`.

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:3000`.

## ✨ Key Features

- **Role-Based Access Control**:
  - **Super Admin**: Manage system-wide settings and company admins.
  - **Company Admin**: Create users and manage polls for their organization.
  - **Employees/Users**: Participate in active polls and view results.
- **Poll Management**: Create detailed polls with title, description, and multiple options.
- **Secure Voting**: Ensure one person, one vote integrity.
- **Visual Analytics**: Interactive charts and graphs to visualize voting results.
- **Responsive Design**: Modern UI capable of working across devices.

## 🔐 API Documentation
A Postman collection is included in the root directory: `VotingSystem.postman_collection.json`. Import this into Postman to test the API endpoints directly.
