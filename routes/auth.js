const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Get data from data module and JWT secret from config
const { users, books } = require('../data/data');
const { JWT_SECRET } = require('../config/config');
const { authenticate } = require('../middleware/auth');

// Task 6: Register New user
router.post('/register', async (req, res) => {
    try {
        const { username, password, email, firstName, lastName } = req.body;

        // Validation
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'Username and password are required'
            });
        }

        // Check if user already exists
        if (users[username]) {
            return res.status(409).json({
                success: false,
                error: 'Conflict',
                message: 'User already exists'
            });
        }

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create new user
        users[username] = {
            username,
            password: hashedPassword,
            email: email || '',
            firstName: firstName || '',
            lastName: lastName || '',
            registeredAt: new Date().toISOString()
        };

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                username,
                email: email || '',
                firstName: firstName || '',
                lastName: lastName || ''
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to register user'
        });
    }
});

// Task 7: Login as a Registered user
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validation
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'Username and password are required'
            });
        }

        // Check if user exists
        const user = users[username];
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Invalid credentials'
            });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
                message: 'Invalid credentials'
            });
        }

        // Create JWT token
        const token = jwt.sign(
            { 
                userId: username, 
                username: user.username 
            },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Set session
        req.session.userId = username;
        req.session.username = user.username;

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                username: user.username,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to login'
        });
    }
});

// Logout endpoint
router.post('/logout', (req, res) => {
    try {
        req.session.destroy((err) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    error: 'Internal server error',
                    message: 'Failed to logout'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Logout successful'
            });
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to logout'
        });
    }
});

// Task 8: Add/Modify a book review (Registered users only)
router.put('/review/:bookId', authenticate, (req, res) => {
    try {
        const bookId = req.params.bookId;
        const { review, rating } = req.body;
        const username = req.user.userId || req.user.username;

        // Validation
        if (!review) {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'Review text is required'
            });
        }

        // Check if book exists
        if (!books[bookId]) {
            return res.status(404).json({
                success: false,
                error: 'Not found',
                message: 'Book not found'
            });
        }

        // Add or modify review
        books[bookId].reviews[username] = {
            review,
            rating: rating || null,
            reviewedBy: username,
            reviewedAt: new Date().toISOString()
        };

        res.status(200).json({
            success: true,
            message: 'Review added/modified successfully',
            bookId,
            review: books[bookId].reviews[username]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to add/modify review'
        });
    }
});

// Task 9: Delete book review added by that particular user
router.delete('/review/:bookId', authenticate, (req, res) => {
    try {
        const bookId = req.params.bookId;
        const username = req.user.userId || req.user.username;

        // Check if book exists
        if (!books[bookId]) {
            return res.status(404).json({
                success: false,
                error: 'Not found',
                message: 'Book not found'
            });
        }

        // Check if user has a review for this book
        if (!books[bookId].reviews[username]) {
            return res.status(404).json({
                success: false,
                error: 'Not found',
                message: 'Review not found or you are not authorized to delete this review'
            });
        }

        // Delete the review
        delete books[bookId].reviews[username];

        res.status(200).json({
            success: true,
            message: 'Review deleted successfully',
            bookId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to delete review'
        });
    }
});

// Get user profile (Registered users only)
router.get('/profile', authenticate, (req, res) => {
    try {
        const username = req.user.userId || req.user.username;
        const user = users[username];

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'Not found',
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            user: {
                username: user.username,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                registeredAt: user.registeredAt
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to get user profile'
        });
    }
});

// Get user's reviews (Registered users only)
router.get('/my-reviews', authenticate, (req, res) => {
    try {
        const username = req.user.userId || req.user.username;
        const userReviews = [];

        // Find all reviews by this user
        Object.keys(books).forEach(bookId => {
            const book = books[bookId];
            if (book.reviews[username]) {
                userReviews.push({
                    bookId,
                    bookTitle: book.title,
                    bookAuthor: book.author,
                    review: book.reviews[username]
                });
            }
        });

        res.status(200).json({
            success: true,
            reviews: userReviews,
            message: 'User reviews retrieved successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to get user reviews'
        });
    }
});

module.exports = router;