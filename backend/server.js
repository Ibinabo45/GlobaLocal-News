const express = require('express')

const app = express();

const PORT = 3010;
app.get('/', (req, res) => {
    res.send('the server is responding on port 3000')
})

app.listen(PORT, () => {
    console.log('server is running on port:${PORT 3000}')
})

app.post('/register', async(req,res) => {
    try{
        const {username, email, password, town } = req.body;
    } 
});



