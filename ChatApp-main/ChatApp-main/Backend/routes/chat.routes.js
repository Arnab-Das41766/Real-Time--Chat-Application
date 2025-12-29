import {Router} from "express";
import {
    searchUsers,
    createOrGetChat,
    getUserChats,
    deleteMessagesForUser,
    getChatById,
    sendMessage,
    getMessage
     // Import the new controller function
} 
    from "../controllers/chat.controller.js"
    import {verifyJWT} from "../middlewares/auth.middleware.js"

const router = Router()

router.route('/search').get(verifyJWT,searchUsers)

router.route('/create').post(verifyJWT, createOrGetChat)

router.route('/chats').get(verifyJWT, getUserChats)

router.route('/chats/:chatId/messages').delete(verifyJWT, deleteMessagesForUser);

router.route('/chats/:chatId').get(verifyJWT, getChatById); // Add the new route

router.route("/sendMessage").post(verifyJWT, sendMessage);
router.route("/getMessage/:chatId").get(verifyJWT, getMessage);

export default router