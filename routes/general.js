const express = require('express');
const router = express.Router();
const axios = require('axios');

// Get books data from data module
const { books } = require('../data/data');

// Task 1: Get the book list available in the shop
router.get('/books', (req, res) => {
    try {
        const bookList = Object.keys(books).map(key => ({
            id: key,
            isbn: books[key].isbn,
            title: books[key].title,
            author: books[key].author,
            reviewCount: Object.keys(books[key].reviews).length
        }));
        
        res.status(200).json({
            success: true,
            books: bookList,
            message: 'Books retrieved successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to retrieve books'
        });
    }
});

// Task 2: Get the books based on ISBN
router.get('/books/isbn/:isbn', (req, res) => {
    try {
        const isbn = req.params.isbn;
        const book = Object.values(books).find(book => book.isbn === isbn);
        
        if (book) {
            res.status(200).json({
                success: true,
                book: book,
                message: 'Book found successfully'
            });
        } else {
            res.status(404).json({
                success: false,
                error: 'Not found',
                message: 'Book with given ISBN not found'
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to retrieve book by ISBN'
        });
    }
});

// Task 3: Get all books by Author
router.get('/books/author/:author', (req, res) => {
    try {
        const author = req.params.author.toLowerCase();
        const booksByAuthor = Object.keys(books)
            .filter(key => books[key].author.toLowerCase().includes(author))
            .map(key => ({
                id: key,
                isbn: books[key].isbn,
                title: books[key].title,
                author: books[key].author,
                reviewCount: Object.keys(books[key].reviews).length
            }));
        
        if (booksByAuthor.length > 0) {
            res.status(200).json({
                success: true,
                books: booksByAuthor,
                message: `Books by author containing "${req.params.author}" found successfully`
            });
        } else {
            res.status(404).json({
                success: false,
                error: 'Not found',
                message: `No books found by author containing "${req.params.author}"`
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to retrieve books by author'
        });
    }
});

// Task 4: Get all books based on Title
router.get('/books/title/:title', (req, res) => {
    try {
        const title = req.params.title.toLowerCase();
        const booksByTitle = Object.keys(books)
            .filter(key => books[key].title.toLowerCase().includes(title))
            .map(key => ({
                id: key,
                isbn: books[key].isbn,
                title: books[key].title,
                author: books[key].author,
                reviewCount: Object.keys(books[key].reviews).length
            }));
        
        if (booksByTitle.length > 0) {
            res.status(200).json({
                success: true,
                books: booksByTitle,
                message: `Books with title containing "${req.params.title}" found successfully`
            });
        } else {
            res.status(404).json({
                success: false,
                error: 'Not found',
                message: `No books found with title containing "${req.params.title}"`
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to retrieve books by title'
        });
    }
});

// Task 5: Get book reviews
router.get('/books/:id/reviews', (req, res) => {
    try {
        const bookId = req.params.id;
        
        if (books[bookId]) {
            const book = books[bookId];
            res.status(200).json({
                success: true,
                book: {
                    id: bookId,
                    isbn: book.isbn,
                    title: book.title,
                    author: book.author,
                    reviews: book.reviews
                },
                message: 'Book reviews retrieved successfully'
            });
        } else {
            res.status(404).json({
                success: false,
                error: 'Not found',
                message: 'Book not found'
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to retrieve book reviews'
        });
    }
});

// Tasks 10-13: Async/Await and Promises methods

// Task 10: Get all books using async callback function
const getAllBooksAsync = async () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const bookList = Object.keys(books).map(key => ({
                    id: key,
                    isbn: books[key].isbn,
                    title: books[key].title,
                    author: books[key].author,
                    reviewCount: Object.keys(books[key].reviews).length
                }));
                resolve(bookList);
            } catch (error) {
                reject(error);
            }
        }, 100); // Simulate async operation
    });
};

router.get('/books/async', async (req, res) => {
    try {
        const bookList = await getAllBooksAsync();
        res.status(200).json({
            success: true,
            books: bookList,
            message: 'Books retrieved successfully using async/await',
            method: 'async-callback'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to retrieve books using async/await'
        });
    }
});

// Task 11: Search by ISBN using Promises
const searchByISBNPromise = (isbn) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const book = Object.values(books).find(book => book.isbn === isbn);
                if (book) {
                    resolve(book);
                } else {
                    reject(new Error('Book not found'));
                }
            } catch (error) {
                reject(error);
            }
        }, 100); // Simulate async operation
    });
};

router.get('/books/promise/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    
    searchByISBNPromise(isbn)
        .then(book => {
            res.status(200).json({
                success: true,
                book: book,
                message: 'Book found successfully using Promises',
                method: 'promise'
            });
        })
        .catch(error => {
            res.status(404).json({
                success: false,
                error: 'Not found',
                message: error.message,
                method: 'promise'
            });
        });
});

// Task 12: Search by Author using Promises
const searchByAuthorPromise = (author) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const booksByAuthor = Object.keys(books)
                    .filter(key => books[key].author.toLowerCase().includes(author.toLowerCase()))
                    .map(key => ({
                        id: key,
                        isbn: books[key].isbn,
                        title: books[key].title,
                        author: books[key].author,
                        reviewCount: Object.keys(books[key].reviews).length
                    }));
                
                if (booksByAuthor.length > 0) {
                    resolve(booksByAuthor);
                } else {
                    reject(new Error('No books found by this author'));
                }
            } catch (error) {
                reject(error);
            }
        }, 100); // Simulate async operation
    });
};

router.get('/books/promise/author/:author', (req, res) => {
    const author = req.params.author;
    
    searchByAuthorPromise(author)
        .then(booksByAuthor => {
            res.status(200).json({
                success: true,
                books: booksByAuthor,
                message: `Books by author "${author}" found successfully using Promises`,
                method: 'promise'
            });
        })
        .catch(error => {
            res.status(404).json({
                success: false,
                error: 'Not found',
                message: error.message,
                method: 'promise'
            });
        });
});

// Task 13: Search by Title using Promises
const searchByTitlePromise = (title) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const booksByTitle = Object.keys(books)
                    .filter(key => books[key].title.toLowerCase().includes(title.toLowerCase()))
                    .map(key => ({
                        id: key,
                        isbn: books[key].isbn,
                        title: books[key].title,
                        author: books[key].author,
                        reviewCount: Object.keys(books[key].reviews).length
                    }));
                
                if (booksByTitle.length > 0) {
                    resolve(booksByTitle);
                } else {
                    reject(new Error('No books found with this title'));
                }
            } catch (error) {
                reject(error);
            }
        }, 100); // Simulate async operation
    });
};

router.get('/books/promise/title/:title', (req, res) => {
    const title = req.params.title;
    
    searchByTitlePromise(title)
        .then(booksByTitle => {
            res.status(200).json({
                success: true,
                books: booksByTitle,
                message: `Books with title "${title}" found successfully using Promises`,
                method: 'promise'
            });
        })
        .catch(error => {
            res.status(404).json({
                success: false,
                error: 'Not found',
                message: error.message,
                method: 'promise'
            });
        });
});

module.exports = router;