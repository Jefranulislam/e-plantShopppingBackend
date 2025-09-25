# Book Review Application - Node.js Backend

This is a complete Node.js Express server application for book reviews with authentication, built as a final project for the IBM Node.js course on Coursera.

## Features

### General User Access (No Authentication Required)
- ✅ **Task 1**: Get all books available in the shop
- ✅ **Task 2**: Get books by ISBN
- ✅ **Task 3**: Get books by Author
- ✅ **Task 4**: Get books by Title
- ✅ **Task 5**: Get book reviews

### User Authentication
- ✅ **Task 6**: User registration with password hashing
- ✅ **Task 7**: User login with JWT and session management

### Authenticated User Features
- ✅ **Task 8**: Add/Modify book reviews (registered users only)
- ✅ **Task 9**: Delete own book reviews (registered users only)

### Async/Promise Implementation
- ✅ **Task 10**: Get all books using async/await callback function
- ✅ **Task 11**: Search by ISBN using Promises
- ✅ **Task 12**: Search by Author using Promises
- ✅ **Task 13**: Search by Title using Promises

## Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT (jsonwebtoken)** - Token-based authentication
- **bcryptjs** - Password hashing
- **express-session** - Session management
- **axios** - HTTP client for async operations
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Jefranulislam/e-plantShopppingBackend.git
   cd e-plantShopppingBackend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - Create a `.env` file in the root directory
   - Add the following variables:
   ```env
   NODE_ENV=development
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   SESSION_SECRET=your-super-secret-session-key-change-this-in-production
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

## API Endpoints

### General Endpoints (No Authentication)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/books` | Get all books |
| GET    | `/api/books/isbn/:isbn` | Get book by ISBN |
| GET    | `/api/books/author/:author` | Get books by author |
| GET    | `/api/books/title/:title` | Get books by title |
| GET    | `/api/books/:id/reviews` | Get book reviews |

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/auth/register` | Register new user |
| POST   | `/api/auth/login` | User login |
| POST   | `/api/auth/logout` | User logout |

### Authenticated Endpoints (Require JWT Token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| PUT    | `/api/auth/review/:bookId` | Add/modify book review |
| DELETE | `/api/auth/review/:bookId` | Delete own book review |
| GET    | `/api/auth/profile` | Get user profile |
| GET    | `/api/auth/my-reviews` | Get user's reviews |

### Async/Promise Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/books/async` | Get all books (async/await) |
| GET    | `/api/books/promise/isbn/:isbn` | Get by ISBN (Promise) |
| GET    | `/api/books/promise/author/:author` | Get by author (Promise) |
| GET    | `/api/books/promise/title/:title` | Get by title (Promise) |

## Sample Data

The application comes with 5 pre-loaded books:

1. **The Power of Now** by Eckhart Tolle (ISBN: 9780143126461)
2. **1984** by George Orwell (ISBN: 9780451524935)
3. **To Kill a Mockingbird** by Harper Lee (ISBN: 9780061120084)
4. **The Catcher in the Rye** by J.D. Salinger (ISBN: 9780316769174)
5. **Of Mice and Men** by John Steinbeck (ISBN: 9780141182636)

## Testing

### Using the Test Script
Run the automated test script:
```bash
node test-api.js
```

### Using Postman

1. **Set up Environment Variables**
   - Create a new Postman environment
   - Add `baseURL` variable: `http://localhost:5000`

2. **Test Authentication Flow**
   ```json
   // Register User (POST /api/auth/register)
   {
       "username": "testuser",
       "password": "password123",
       "email": "test@example.com",
       "firstName": "Test",
       "lastName": "User"
   }

   // Login User (POST /api/auth/login)
   {
       "username": "testuser",
       "password": "password123"
   }
   ```

3. **For Authenticated Requests**
   - Add Authorization header: `Bearer <your-jwt-token>`

## Project Structure

```
book-review-app/
├── config/
│   └── config.js          # Configuration settings
├── data/
│   └── data.js           # Sample data (books and users)
├── middleware/
│   └── auth.js           # Authentication middleware
├── routes/
│   ├── general.js        # General user routes
│   └── auth.js           # Authentication routes
├── .env                  # Environment variables
├── .gitignore           # Git ignore file
├── index.js             # Main server file
├── package.json         # Project dependencies
├── test-api.js          # API testing script
├── start-server.bat     # Windows server start script
└── API_DOCUMENTATION.md # API documentation
```

## Key Features Implemented

### Authentication & Security
- **Password Hashing**: Using bcryptjs for secure password storage
- **JWT Tokens**: Stateless authentication with 24-hour expiry
- **Session Management**: Express sessions for additional security
- **Dual Authentication**: Supports both JWT and session-based auth

### Error Handling
- Comprehensive error responses with status codes
- Input validation for all endpoints
- Proper HTTP status codes (200, 201, 400, 401, 403, 404, 500)

### Async Operations
- **Promises**: Used for search operations by ISBN, author, and title
- **Async/Await**: Implemented for retrieving all books
- **Error Handling**: Proper async error handling with try-catch blocks

### API Design
- RESTful API design principles
- Consistent JSON response format
- CORS enabled for cross-origin requests
- Proper HTTP methods (GET, POST, PUT, DELETE)

## Evaluation Criteria Coverage (30 Points)

### General Users (14 Points)
- ✅ Task 1: Get book list (2 pts)
- ✅ Task 2: Get books by ISBN (2 pts)
- ✅ Task 3: Get books by Author (2 pts)
- ✅ Task 4: Get books by Title (2 pts)
- ✅ Task 5: Get book reviews (2 pts)
- ✅ Task 6: Register new user (3 pts)
- ✅ Task 7: Login as registered user (3 pts)

### Registered Users (4 Points)
- ✅ Task 8: Add/Modify book review (2 pts)
- ✅ Task 9: Delete book review (2 pts)

### Node.js Async/Promise Methods (8 Points)
- ✅ Task 10: Get all books using async callback (2 pts)
- ✅ Task 11: Search by ISBN using Promises (2 pts)
- ✅ Task 12: Search by Author using Promises (2 pts)
- ✅ Task 13: Search by Title using Promises (2 pts)

### Project Submission (2 Points)
- ✅ Task 14: GitHub submission (2 pts)

## GitHub Repository

**Repository URL**: https://github.com/Jefranulislam/e-plantShopppingBackend

## Screenshots for Peer Review

When testing with Postman, ensure to take screenshots as specified in the course instructions for peer review evaluation.

## License

This project is created for educational purposes as part of the IBM Node.js course on Coursera.

## Author

**Jefranul Islam**
- GitHub: [@Jefranulislam](https://github.com/Jefranulislam)
- Project: Book Review Application Backend