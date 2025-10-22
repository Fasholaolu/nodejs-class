
import express from 'express' //module
import router from './Routes/userroutes.js'
const app = express()

app.use(router)

app.listen(3000, () => {
    console.log('Server running on port 3000')
})