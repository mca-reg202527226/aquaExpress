const expreass = require('express');
const dotenv = require('dotenv')
const connectDB = require('./src/config/db');
dotenv.config();
connectDB()   // call connecect db 

 //read .env file and add to process.env
//build -in middleware
const app = expreass();

app.use(expreass.json()); //body parser
app.use(expreass.urlencoded({extended: true}));

//-healthy check 
app.get('/', (req, res) => {
    res.json({message : 'product api is running !!'});

});
//start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port HTTP://localhost:${PORT}`);
});