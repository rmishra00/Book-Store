require('dotenv/config');
const express = require('express');
const bookRouter = require('./routes/book.routes');
const authorRouter = require('./routes/author.routes')
const {loggerMiddleware} = require('./middlewares/logger')

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);

app.use('/books', bookRouter);
app.use('/authors', authorRouter)

app.listen(8000, () => {
  console.log('server is running on Port: 8000');

});