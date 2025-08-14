class Book{
    id: number;
    title: string;
    author: string;
    year: number;
    constructor(id : number, title : string, author : string, year : number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class TextBook extends Book {
    grade: number;
    constructor(id: number, title: string, author: string, year: number, grade: number) {
        super(id, title,author,year)
        this.grade = grade
    }
}

class Library<T extends Book>{
    books: T[] = [];
    addBook(book: T): void{
        this.books.push(book);
    }
    getBookById(id : number): T | undefined {
        return this.books.find((book) => book.id === id)
    }
    removeBook(id : number) : void {
        this.books = this.books.filter((book) => book.id !== id)
    }
    updateBook(id : number , updateBook : T): void {
        const index = this.books.findIndex((book) => book.id === id);
        if (index !== -1) {
            this.books[index] = updateBook;
        } else {
            console.log("Không tìm thấy");
        }
    }
    listBook() : T[] {
        return this.books
    }
    findBooksByTitleOrAuthor(searchTerm: string): T[]{
        return this.books.filter((book) => book.title.includes(searchTerm)|| book.author.includes(searchTerm))
    }
    getTotalBooks(): number {
        return this.books.length
    }
    findBooksByYear(year: number): T[]{
        return this.books.filter((book)=> book.year === year)
    }
}
let lib = new Library<TextBook>()
lib.addBook({id : 1, title : "book1", author: "author1", year : 1990, grade : 5})