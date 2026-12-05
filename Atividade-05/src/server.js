require('dotenv').config();
const express = require('express');
const app = express();
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(router);

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
})