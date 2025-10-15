import { WebSocketServer, WebSocket } from "ws"

const ws = new WebSocketServer({ port: 8080 })

interface SocketProps {
    socket: WebSocket
    roomId: string
}

let allSockets: SocketProps[] = [];

ws.on("connection", (socket) => {

    socket.on("message", (message: string) => {

        const parsedMessage = JSON.parse(message);

        if (parsedMessage.type == "join") {

            console.log("User joined")

            allSockets.push({
                socket: socket,
                roomId: parsedMessage.payload.roomId
            })
        }

        if (parsedMessage.type == "chat") {

            const curretUserRoom = allSockets.find((user) => user.socket == socket)?.roomId

            allSockets.forEach((user) => {

                if (curretUserRoom == user.roomId) {

                    user.socket.send(parsedMessage.payload.message)

                }

            })
        }
    })
});