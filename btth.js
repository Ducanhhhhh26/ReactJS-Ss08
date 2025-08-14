"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    year;
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class TextBook extends Book {
    grade;
    constructor(id, title, author, year, grade) {
        super(id, title, author, year);
        this.grade = grade;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    getBookById(id) {
        return this.books.find((book) => book.id === id);
    }
    removeBook(id) {
        this.books = this.books.filter((book) => book.id !== id);
    }
    updateBook(id, updateBook) {
        const index = this.books.findIndex((book) => book.id === id);
        if (index !== -1) {
            this.books[index] = updateBook;
        }
        else {
            console.log("Không tìm thấy");
        }
    }
    listBook() {
        return this.books;
    }
    findBooksByTitleOrAuthor(searchTerm) {
        return this.books.filter((book) => book.title.includes(searchTerm) || book.author.includes(searchTerm));
    }
    getTotalBooks() {
        return this.books.length;
    }
    findBooksByYear(year) {
        return this.books.filter((book) => book.year === year);
    }
}
let lib = new Library();
lib.addBook({ id: 1, title: "book1", author: "author1", year: 1990, grade: 5 });
