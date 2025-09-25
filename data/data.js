// Sample books data (in a real app, this would be in a database)
let books = {
    1: {
        isbn: "9780143126461",
        title: "The Power of Now",
        author: "Eckhart Tolle",
        reviews: {}
    },
    2: {
        isbn: "9780451524935",
        title: "1984",
        author: "George Orwell",
        reviews: {}
    },
    3: {
        isbn: "9780061120084",
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        reviews: {}
    },
    4: {
        isbn: "9780316769174",
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        reviews: {}
    },
    5: {
        isbn: "9780141182636",
        title: "Of Mice and Men",
        author: "John Steinbeck",
        reviews: {}
    }
};

// Users data (in a real app, this would be in a database)
let users = {};

module.exports = {
    books,
    users
};