# Book Review Application API Documentation

## Base URL
```
http://localhost:5000
```

## API Endpoints

### General User Endpoints (No Authentication Required)

#### 1. Get All Books (Task 1)
**GET** `/api/books`
- Returns list of all available books
- Response includes book ID, ISBN, title, author, and review count

Example response:
```json
{
    "success": true,
    "books": [
        {
            "id": "1",
            "isbn": "9780143126461",
            "title": "The Power of Now",
            "author": "Eckhart Tolle",
            "reviewCount": 0
        }
    ],
    "message": "Books retrieved successfully"
}
```

#### 2. Get Book by ISBN (Task 2)
**GET** `/api/books/isbn/:isbn`
- Returns book details for specific ISBN
- Example: `/api/books/isbn/9780143126461`

#### 3. Get Books by Author (Task 3)
**GET** `/api/books/author/:author`
- Returns all books by specific author (case insensitive partial match)
- Example: `/api/books/author/Orwell`

#### 4. Get Books by Title (Task 4)
**GET** `/api/books/title/:title`
- Returns all books with matching title (case insensitive partial match)
- Example: `/api/books/title/1984`

#### 5. Get Book Reviews (Task 5)
**GET** `/api/books/:id/reviews`
- Returns book details with all reviews
- Example: `/api/books/1/reviews`

### Authentication Endpoints

#### 6. Register User (Task 6)
**POST** `/api/auth/register`

Request Body:
```json
{
    "username": "testuser",
    "password": "password123",
    "email": "test@example.com",
    "firstName": "Test",
    "lastName": "User"
}
```

#### 7. Login User (Task 7)
**POST** `/api/auth/login`

Request Body:
```json
{
    "username": "testuser",
    "password": "password123"
}
```

Response includes JWT token for authentication.

### Authenticated User Endpoints (Require Login)

#### 8. Add/Modify Book Review (Task 8)
**PUT** `/api/auth/review/:bookId`
- Requires authentication (JWT token in Authorization header as "Bearer <token>")
- Add or modify a review for a specific book

Request Body:
```json
{
    "review": "This is a great book!",
    "rating": 5
}
```

Headers:
```
Authorization: Bearer <your-jwt-token>
```

#### 9. Delete Book Review (Task 9)
**DELETE** `/api/auth/review/:bookId`
- Requires authentication
- Delete user's own review for a specific book

Headers:
```
Authorization: Bearer <your-jwt-token>
```

### Async/Promise Methods

#### 10. Get All Books (Async Callback) (Task 10)
**GET** `/api/books/async`
- Returns all books using async/await pattern

#### 11. Get Book by ISBN (Promise) (Task 11)
**GET** `/api/books/promise/isbn/:isbn`
- Returns book by ISBN using Promise pattern

#### 12. Get Books by Author (Promise) (Task 12)
**GET** `/api/books/promise/author/:author`
- Returns books by author using Promise pattern

#### 13. Get Books by Title (Promise) (Task 13)
**GET** `/api/books/promise/title/:title`
- Returns books by title using Promise pattern

## Testing with Postman

### Step 1: Set up Environment
1. Create a new environment in Postman
2. Add variable `baseURL` with value `http://localhost:5000`

### Step 2: Test General Endpoints (Tasks 1-5)
1. GET {{baseURL}}/api/books
2. GET {{baseURL}}/api/books/isbn/9780143126461
3. GET {{baseURL}}/api/books/author/Orwell
4. GET {{baseURL}}/api/books/title/1984
5. GET {{baseURL}}/api/books/1/reviews

### Step 3: Test Authentication (Tasks 6-7)
1. POST {{baseURL}}/api/auth/register (with user data)
2. POST {{baseURL}}/api/auth/login (save the token from response)

### Step 4: Test Authenticated Features (Tasks 8-9)
1. PUT {{baseURL}}/api/auth/review/1 (with Authorization header)
2. DELETE {{baseURL}}/api/auth/review/1 (with Authorization header)

### Step 5: Test Async Methods (Tasks 10-13)
1. GET {{baseURL}}/api/books/async
2. GET {{baseURL}}/api/books/promise/isbn/9780143126461
3. GET {{baseURL}}/api/books/promise/author/Orwell
4. GET {{baseURL}}/api/books/promise/title/1984

## Sample Test Data

Use these books for testing:
- ID: 1, ISBN: 9780143126461, Title: "The Power of Now", Author: "Eckhart Tolle"
- ID: 2, ISBN: 9780451524935, Title: "1984", Author: "George Orwell"
- ID: 3, ISBN: 9780061120084, Title: "To Kill a Mockingbird", Author: "Harper Lee"
- ID: 4, ISBN: 9780316769174, Title: "The Catcher in the Rye", Author: "J.D. Salinger"
- ID: 5, ISBN: 9780141182636, Title: "Of Mice and Men", Author: "John Steinbeck"