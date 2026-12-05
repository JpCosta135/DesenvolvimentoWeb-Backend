require('dotenv').config();
const express = require('express');
const app = express();
const crypto = require('crypto');
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.post('/auth/register', (req, res) => {

});
app.post('/auth/login', async (req, res) => {

});
app.post('/expenses', async (req, res) => {

})
app.get('/categories', (req, res) => {

})
app.get('/expenses', (req, res) => {

})
app.get('/expenses/:id', (req, res) => {

})
app.put('/expenses/:id', (req, res) => {

})
app.delete('/expenses/:id', (req, res) => {

})

app.listen(PORT, () => {})