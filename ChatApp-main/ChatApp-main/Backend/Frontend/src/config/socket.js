import socket from 'socket.io-client';


let socketInstance = null;

let URL = "https://chatapp-ed5k.onrender.com"
export const initializeSocket = (chatId) => {

    socketInstance = socket(URL, {
        auth: {
            token: localStorage.getItem('token')
        },
        query: {
            chatId
        }
    });

    return socketInstance;

}

export const receiveMessage = (eventName, cb) => {
    socketInstance.on(eventName, cb);
}

export const sendMessage = (eventName, data) => {
    socketInstance.emit(eventName, data);
}