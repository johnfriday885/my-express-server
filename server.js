const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('<h1>hello world!</h1>')
});

//you can repond to different route by creatig another app
app.get('/contact', function(req, res){
   res.send('contact me at: fridayjohnarigu@gmaile.com')
})

app.get('/about', function(req, res){
    res.send('my name is john and i love to code')
})

//you can set up many rout as you wish, that means 
//you can start building your website to have many pages as you can

app.get('/hobbies', function(req, res){
    res.send('my name is john and i love sport, coding, and reading')
})

app.get('/testimony', function(req, res){
    res.send('i never regret knowing you! it is a pleasure')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


