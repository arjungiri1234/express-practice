

// const express = require('express');
// const app = express();

// app.use(express.json());

// //CORS handler

// app.use(function(req, res, next){
//     res.header('Access-Control-Allow-Origin', '*');
//     res.header('Access-Control-Allow-Methods', 
//     'GET,PUT,POST,PATCH,DELETE,OPTIONS');
//     res.header('Access-Control-Allow-Headers', 
//      'Content-Type, Authorization, Content-Length, X-Requested-With');
//     if (req.method === "OPTIONS") res.sendStatus(200);
//     else next();
//     });


// //Books inventory  
// let books = [
//         {
//             id: "1",
//             title: "Reactions in REACT",
//             author: "Ben Dover",
//             publisher: "Random House",
//             isbn: "978-3-16-148410-0",
//             avail: true,
//             who: "",
//             due: ""
//         },
//         {
//             id: "2",
//             title: "Express-sions",
//             author: "Frieda Livery",
//             publisher: "Chaotic House",
//             isbn: "978-3-16-148410-2",
//             avail: true,
//             who: "",
//             due: ""
//         },
//         {
//             id: "3",
//             title: "Restful REST",
//             author: "Al Gorthim",
//             publisher: "ACM",
//             isbn: "978-3-16-143310-1",
//             avail: true,
//             who: "",
//             due: ""
//         },
//         {
//             id: "4",
//             title: "See Essess",
//             author: "Anna Log",
//             publisher: "O'Reilly",
//             isbn: "987-6-54-148220-1",
//             avail: false,
//             who: "Homer",
//             due: "1/1/23"
//         },
//         {
//             id: "5",
//             title: "Scripting in JS",
//             author: "Dee Gital",
//             publisher: "IEEE",
//             isbn: "987-6-54-321123-1",
//             avail: false,
//             who: "Marge",
//             due: "1/2/23"
//         },
//         {
//             id: "6",
//             title: "Be An HTML Hero",
//             author: "Jen Neric",
//             publisher: "Coders-R-Us",
//             isbn: "987-6-54-321123-2",
//             avail: false,
//             who: "Lisa",
//             due: "1/3/23"
//         }
//     ];



//     app.get('/',(req,res)=>{
//       res.send('Hello')
//     })
   
// //creating GET route to get all the books(title and ID) regardless of checked out status
// // app.get('/books', (req,res)=>{
// //     const bookList = books.map(book => (
// //         { id: book.id, 
// //          title: book.title 
// //         }));
// //     res.send(bookList);
// //    })


// app.get('/books', (req, res) => {
//   if (req.query.avail === "true") {
//     const availableBooks = books.filter(book => book.avail).map(book => ({ id: book.id, title: book.title }));
//     res.json(availableBooks);
//   } else if (req.query.avail === "false") {
//     const checkedOutBooks = books.filter(book => !book.avail).map(book => ({ id: book.id, title: book.title }));
//     res.json(checkedOutBooks);
//   } else {
//     const allBooks = books.map(book => ({ id: book.id, title: book.title }));
//     res.json(allBooks);
//   }
// });

// //creating /book/id route to return all the details of books mathching id 
// function bookAvailable(id) {
//     return books.findIndex(b => b.id === id);
// }
// app.get('/books/:id', (req, res) => {
//     const bookIndex = bookAvailable(req.params.id);
//     if (bookIndex !== -1) {
//         res.send(books[bookIndex]);
//     } else {
//         res.send({ message: "Book is not avialable. 404 not found" });
//     }
// });


// //Deleting books permanently whether it is available or not with id 
// app.delete('/books/:id', (req, res) => {
//     const index = books.findIndex(b => b.id === req.params.id);
//     if (index !== -1) {
//       books.splice(index, 1);
//       res.send({ message: "Your book is deleted" });
//     } else {
//       res.send({ message: "Book is not found" });
//     }
//   });




// // GET METHOD: returs list of all books which are available to be cheked out 

// // app.get('/books', (req, res) => {
// //     if (req.query.avail === "true") {
// //       const availableBooks = [];
// //       for (let i = 0; i < books.length; i++) {
// //         if (books[i].avail) {
// //           availableBooks.push({ id: books[i].id, title: books[i].title });
// //         }
// //       }
// //       res.json(availableBooks);
// //     } else if (req.query.avail === "false") {
// //       const checkedOutBooks = [];
// //       for (let i = 0; i < books.length; i++) {
// //         if (!books[i].avail) {
// //           checkedOutBooks.push({ id: books[i].id, title: books[i].title });
// //         }
// //       }
// //       res.json(checkedOutBooks);
// //     } else {
// //       res.json({ message: "Invalid query parameter" });
// //     }
// //   });
  

//   //POST METHOD: adding a new book which includes id and status 
// app.post('/books', (req, res) => {
  
//     const book = req.body;

   
//     const bookExists = books.some(b => b.id === book.id);
//     if (bookExists) {
//          res.send({ message: "Same Id existed. Make different ID." });
//     }

 
//     books.push(book);

    
//     res.send(book);
// });

// // PUT METHOD: For book matching id, update any properties present in request body (JSON). Can be used to check in or out.
// app.put('/books/:id', (req, res) => {
//     // Find the book by its id
//     const updatedBooks = books.find(b => b.id === req.params.id);
  
  
//     if (updatedBooks) {
//       if (req.body.title) updatedBooks.title = req.body.title;
//       if (req.body.author) updatedBooks.author = req.body.author;
//       if (req.body.publisher) updatedBooks.publisher = req.body.publisher;
//       if (req.body.isbn) updatedBooks.isbn = req.body.isbn;
//       if (req.body.avail !== undefined) updatedBooks.avail = req.body.avail;
//       if (req.body.who) updatedBooks.who = req.body.who;
//       if (req.body.due) updatedBooks.due = req.body.due;
  
      
//       res.send(updatedBooks);
//     } else {
//       res.send({ message: "Book is not found. Status code 404" }); 
//     }
//   });

// app.listen(3000, ()=>{
//     console.log("It is running ")
// });



