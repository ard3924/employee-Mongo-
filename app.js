const express = require('express')
const app = express()
require('dotenv').config()
const PORT = process.env.PORT

app.set('view engine', 'ejs')
const path = require('path');
app.set('views', path.join(__dirname, 'views'))
app.use(express.static("public"))

const methodOverride = require('method-override');
app.use(methodOverride('_method'));

const connectDB = require('./connection')
const basicroutes = require('./routes/basicRoute')

connectDB()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const nav = [
    { link: '/basic', name: 'HOME' },
    { link: '/basic/form', name: 'Add Student' }
];

app.use('/basic', basicroutes(nav));
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})
