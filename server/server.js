const app = require('./src/app')
const connectToDb = require('./src/database/database')

connectToDb()
app.listen(3000, ()=>{
    console.log("http://localhost:3000")
})