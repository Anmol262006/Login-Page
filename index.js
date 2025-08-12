const express = require('express') ; 
const cors = require('cors') ;
const path = require('path'); 
const app = express() ;
const cookieParser = require('cookie-parser');

app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true
}))
app.use(cookieParser())
const db = require('./config/mongoose-connection') ;
const ownersRouter = require('./routes/ownersRouter') ;
const productsRouter = require('./routes/productsRouter') ;
const usersRouter = require('./routes/usersRouter') ;



app.use(express.static(path.join(__dirname,'public'))) ;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine' , 'ejs') ;


app.use('/owners' , ownersRouter)
app.use('/products' , productsRouter)
app.use('/users' , usersRouter)




app.listen(3000 , () => {
    console.log("server is running on port 3000")
})