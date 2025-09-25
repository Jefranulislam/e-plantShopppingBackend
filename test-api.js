const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testAPI() {
    console.log('Testing Book Review API...\n');

    try {
        // Test 1: Get all books
        console.log('1. Testing GET /api/books');
        const booksResponse = await axios.get(`${BASE_URL}/api/books`);
        console.log('✓ Success:', booksResponse.data.message);
        console.log('Books count:', booksResponse.data.books.length);

        // Test 2: Get book by ISBN
        console.log('\n2. Testing GET /api/books/isbn/:isbn');
        const isbnResponse = await axios.get(`${BASE_URL}/api/books/isbn/9780451524935`);
        console.log('✓ Success:', isbnResponse.data.message);
        console.log('Book found:', isbnResponse.data.book.title);

        // Test 3: Get books by author
        console.log('\n3. Testing GET /api/books/author/:author');
        const authorResponse = await axios.get(`${BASE_URL}/api/books/author/Orwell`);
        console.log('✓ Success:', authorResponse.data.message);
        console.log('Books found:', authorResponse.data.books.length);

        // Test 4: Get books by title
        console.log('\n4. Testing GET /api/books/title/:title');
        const titleResponse = await axios.get(`${BASE_URL}/api/books/title/1984`);
        console.log('✓ Success:', titleResponse.data.message);
        console.log('Books found:', titleResponse.data.books.length);

        // Test 5: Get book reviews
        console.log('\n5. Testing GET /api/books/:id/reviews');
        const reviewsResponse = await axios.get(`${BASE_URL}/api/books/2/reviews`);
        console.log('✓ Success:', reviewsResponse.data.message);
        console.log('Book:', reviewsResponse.data.book.title);

        // Test 6: Register user
        console.log('\n6. Testing POST /api/auth/register');
        const registerResponse = await axios.post(`${BASE_URL}/api/auth/register`, {
            username: 'testuser',
            password: 'password123',
            email: 'test@example.com',
            firstName: 'Test',
            lastName: 'User'
        });
        console.log('✓ Success:', registerResponse.data.message);

        // Test 7: Login user
        console.log('\n7. Testing POST /api/auth/login');
        const loginResponse = await axios.post(`${BASE_URL}/api/auth/login`, {
            username: 'testuser',
            password: 'password123'
        });
        console.log('✓ Success:', loginResponse.data.message);
        const token = loginResponse.data.token;

        // Test 8: Add review (authenticated)
        console.log('\n8. Testing PUT /api/auth/review/:bookId (with authentication)');
        const reviewResponse = await axios.put(`${BASE_URL}/api/auth/review/2`, {
            review: 'This is an excellent dystopian novel!',
            rating: 5
        }, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        console.log('✓ Success:', reviewResponse.data.message);

        // Test 9: Delete review (authenticated)
        console.log('\n9. Testing DELETE /api/auth/review/:bookId (with authentication)');
        const deleteResponse = await axios.delete(`${BASE_URL}/api/auth/review/2`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        console.log('✓ Success:', deleteResponse.data.message);

        // Test 10: Get all books (async)
        console.log('\n10. Testing GET /api/books/async (async callback)');
        const asyncResponse = await axios.get(`${BASE_URL}/api/books/async`);
        console.log('✓ Success:', asyncResponse.data.message);
        console.log('Method:', asyncResponse.data.method);

        // Test 11: Get book by ISBN (promise)
        console.log('\n11. Testing GET /api/books/promise/isbn/:isbn');
        const promiseIsbnResponse = await axios.get(`${BASE_URL}/api/books/promise/isbn/9780451524935`);
        console.log('✓ Success:', promiseIsbnResponse.data.message);
        console.log('Method:', promiseIsbnResponse.data.method);

        // Test 12: Get books by author (promise)
        console.log('\n12. Testing GET /api/books/promise/author/:author');
        const promiseAuthorResponse = await axios.get(`${BASE_URL}/api/books/promise/author/Orwell`);
        console.log('✓ Success:', promiseAuthorResponse.data.message);
        console.log('Method:', promiseAuthorResponse.data.method);

        // Test 13: Get books by title (promise)
        console.log('\n13. Testing GET /api/books/promise/title/:title');
        const promiseTitleResponse = await axios.get(`${BASE_URL}/api/books/promise/title/1984`);
        console.log('✓ Success:', promiseTitleResponse.data.message);
        console.log('Method:', promiseTitleResponse.data.method);

        console.log('\n🎉 All tests passed! API is working correctly.');

    } catch (error) {
        console.error('❌ Test failed:', error.response?.data?.message || error.message);
        if (error.response?.status === 404) {
            console.log('Make sure the server is running on http://localhost:5000');
        }
    }
}

// Run tests
testAPI();