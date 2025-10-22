
import express from 'express'
import { getHome } from '../Controller/usercontroller.js'

const router = express.Router()
router.get('/', getHome);
 
export default router;