# 🚀 Flight Booking AI System - Quick Start Guide

A complete full-stack application with Spring AI backend and React frontend.

## 📋 Prerequisites

- **Java 17+**
- **Node.js 16+**
- **Maven**
- **Qdrant** (vector database) - running on `localhost:6333`
- **OpenAI API Key**
- **MariaDB** (optional, for production)

## 🔧 Backend Setup (Spring Boot)

### 1. Set Environment Variables

Create a `.env` file or set system environment variables:

```bash
export OPENAI_API_KEY="your-openai-api-key"
export ANTHROPIC_API_KEY="your-anthropic-api-key"  # Optional
```

### 2. Start Qdrant Vector Store

Using Docker:

```bash
docker run -p 6333:6333 qdrant/qdrant
```

### 3. Configure Database (application.yml)

The backend is configured to use MariaDB. Update connection settings if needed:

```yaml
spring:
  datasource:
    url: jdbc:mariadb://localhost:3306/your_database
    username: your_username
    password: your_password
```

### 4. Run Backend

```bash
cd springaidemo

# Using Maven wrapper
./mvnw spring-boot:run

# Or on Windows
mvnw.cmd spring-boot:run
```

Backend will start on **port 8090**

### Backend Endpoints:

- **Bookings CRUD:** `http://localhost:8090/api/bookings`
- **AI Chat:** `http://localhost:8090/api/chat`
- **Document Ingestion:** `http://localhost:8090/api/documents`

## 🎨 Frontend Setup (React + Vite)

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Frontend will start on **port 5173**: `http://localhost:5173`

## 🎯 Usage Workflow

### Step 1: Upload Documents 📄

1. Go to **Documents** tab
2. Upload flight schedules, policies, or information (PDF, TXT, DOC, etc.)
3. Documents are chunked and stored in Qdrant vector store
4. These documents provide context for the AI assistant

### Step 2: Create Bookings ✈️

1. Go to **Bookings** tab
2. Click **"New Booking"**
3. Fill in booking details:
   - Booking Number: BK001
   - First Name: John
   - Last Name: Doe
   - From: New York
   - To: Los Angeles
   - Date: 2025-11-15
4. Click **"Create"**

### Step 3: Chat with AI Assistant 💬

1. Go to **AI Assistant** tab
2. Ask questions like:
   - "What flights are available from New York to Los Angeles?"
   - "Show me booking policies"
   - "What are the destinations?"
3. AI responds with context from uploaded documents and booking data

### Step 4: Manage Bookings

- **Edit:** Click "Edit" button → Modify details → Save
- **Cancel:** Click "Cancel" → Confirm → Booking is cancelled
- **Delete:** Click "Delete" → Confirm → Booking is removed

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│           React Frontend (Port 5173)        │
│  - BookingManager (CRUD)                    │
│  - AiChat (Chat Interface)                  │
│  - DocumentUploader (File Upload)           │
└──────────────────┬──────────────────────────┘
                   │ Axios HTTP
                   ▼
┌─────────────────────────────────────────────┐
│       Spring Boot Backend (Port 8090)       │
│                                             │
│  Controllers:                               │
│  - BookingDetailsController                 │
│  - ChatController                           │
│  - DocumentIngestionController              │
│                                             │
│  Services:                                  │
│  - BookingDetailsService                    │
│  - AiChatService (Spring AI)                │
│  - IngestionService (Document Processing)   │
│                                             │
│  Repository:                                │
│  - BookingDetailsRepository (JPA)           │
└──────┬─────────────────┬────────────────────┘
       │                 │
       ▼                 ▼
┌─────────────┐   ┌─────────────────┐
│  MariaDB    │   │ Qdrant Vector   │
│  (Bookings) │   │ Store (Docs)    │
└─────────────┘   └─────────────────┘
                         │
                         ▼
                  ┌─────────────┐
                  │  OpenAI API │
                  │  (Chat GPT) │
                  └─────────────┘
```

## 📦 Tech Stack Summary

### Backend:

- **Spring Boot 3.5.7**
- **Spring AI 1.0.3** (OpenAI integration)
- **Spring Data JPA** (Database)
- **Qdrant** (Vector store for RAG)
- **MariaDB** (Relational database)
- **Lombok** (Code generation)

### Frontend:

- **React 19.1**
- **Vite 7.1**
- **Tailwind CSS 4.1**
- **Axios 1.13**

## 🔍 Testing the System

### Test Booking CRUD:

```bash
# Create booking
curl -X POST http://localhost:8090/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "number": "BK001",
    "firstName": "John",
    "lastName": "Doe",
    "from": "NYC",
    "to": "LA",
    "date": "2025-11-15"
  }'

# Get all bookings
curl http://localhost:8090/api/bookings
```

### Test AI Chat:

```bash
curl -X POST http://localhost:8090/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What flights are available?"}'
```

### Test Document Upload:

```bash
curl -X POST http://localhost:8090/api/documents/ingest \
  -F "file=@flight_schedule.pdf" \
  -F "metadata={\"category\":\"flight-info\"}"
```

## 🎨 Features Implemented

### ✅ Backend:

- [x] Complete CRUD API for bookings
- [x] AI-powered chat with RAG
- [x] Document ingestion (PDF, TXT, DOC, DOCX)
- [x] Vector store integration
- [x] Change/Cancel booking endpoints
- [x] Error handling & validation
- [x] Logging

### ✅ Frontend:

- [x] Booking management UI
- [x] Interactive AI chat interface
- [x] Document upload with progress
- [x] Real-time notifications
- [x] Responsive design
- [x] Form validation
- [x] Loading states
- [x] Tab navigation

## 🚨 Troubleshooting

### Backend won't start:

- Check if port 8090 is available
- Verify OPENAI_API_KEY is set
- Ensure Qdrant is running on port 6333
- Check MariaDB connection

### Frontend can't connect:

- Verify backend is running on port 8090
- Check CORS settings (already set to `origins = "*"`)
- Check browser console for errors

### AI not responding:

- Verify OpenAI API key is valid
- Check Qdrant vector store is running
- Upload some documents first for better context

### Documents not uploading:

- Check file format (PDF, TXT, MD, DOC, DOCX)
- Verify Qdrant is running
- Check file size limits

## 📚 Next Steps

1. **Add Authentication:** Implement Spring Security + JWT
2. **Add User Management:** Multi-user support
3. **Improve AI Context:** Fine-tune prompts, add more documents
4. **Add Search Filters:** Filter bookings by date, route, name
5. **Add Notifications:** Email confirmations for bookings
6. **Add Analytics:** Dashboard with booking statistics

## 🤝 API Documentation

Full API documentation available at:

- Swagger UI: `http://localhost:8090/swagger-ui.html` (if configured)
- See individual controller files for endpoint details

## 📄 License

This project is for educational/demonstration purposes.

---

**Enjoy your Flight Booking AI System! ✈️🤖**
