const express = require('express')
const app = express()
const {makeCoffee} = require('./data.js')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.set('view engine', 'ejs')
app.set('views', 'templates')

app.use('/styles', express.static('includes/styles'))
app.use('/images', express.static('includes/images'))

const host = "localhost"
const port = 3000

let state = false


app.get('/set/on', (req, res) => {
    if (state == false) {
        state = true
    }
    res.render('state', {
        state: 'TURNED ON'
    })
})

app.get('/set/off', (req, res) => {
    if (state == true) {
        state = false
    }
    res.render('state', {
        state: 'TURNED OFF'
    })
})

app.get('/switch', (req, res) => {
    if (state == true) {state = false} 
    else {state = true}

    if (state == true) {
        res.render('state', {
            state: 'TURNED ON'
        })        
    } else if (state == false) {
        res.render('state', {
            state: 'TURNED OFF'
        })        
    }
})

app.get('/coffee', (req, res) => {

    makeCoffee(state)
    .then((result) => {
        console.log(result);  // Logs "☕ Coffee is ready!" after 2 seconds
        res.render('coffee', {
            response: result
        })
    })
    .catch((error) => {
        console.error(error);  // If the machine is off, logs the rejection message
        res.render('coffee', {
            response: error
        })
    })
})


app.listen(port, host, () => {console.log(`${host}:${port} kuuntelee...`)})