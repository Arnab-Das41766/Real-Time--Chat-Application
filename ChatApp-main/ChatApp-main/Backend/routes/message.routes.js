import {Router} from "express";

import {
    sendMessage,
    getMessage
} from "../controllers/message.controller.js"

import {verifyJWT} from "../middlewares/auth.middleware.js"
const router = Router()

router.route('/sendMessage').post(verifyJWT,sendMessage)

router.route('/getMessage/:chatId').get(verifyJWT, getMessage)


export default router