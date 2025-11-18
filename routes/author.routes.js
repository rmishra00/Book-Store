const express = require('express');
const router = express.Router();
const db = require('../db/index');
const { authorsTable, booksTable } = require('../models');
const { eq } = require('drizzle-orm');


router.get('/', async function (req, res){
  const authors =  await db.select().from(authorsTable);
  return res.json(authors);
})

router.get('/:id', async function (req, res){
  const [author] = await db.select().from(authorsTable).where(eq(authorsTable.id, req.params.id));
  if(!author){
    return res.status(404).json({error: `Author with ID ${req.params.id} doesn't exist`});
  }
  return res.json(author);
})

router.post('/', async(req,res) =>{
  const {firstName, lastName, email} = req.body;
 const [result] = await db.insert(authorsTable).values({
    firstName,
    lastName,
    email
  }).returning({ id: authorsTable.id});
  return res.json({message: 'Author has been created', id:result.id})
})

router.get('/:id/books', async function(req,res){
  const books = await db.select().from(booksTable).where(eq(booksTable.authorId, req.params.id))
  return res.json(books);

})

module.exports = router;