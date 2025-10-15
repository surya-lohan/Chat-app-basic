import { useEffect, useRef, useState } from "react"

const App = () => {

  const [messages , setMessages] = useState<Array<string>>([])
  const wsRef = useRef<WebSocket>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(()  => {
    const ws = new WebSocket("http://localhost:8080");

    ws.onmessage = (event) => {
      
      setMessages(msgs => [...msgs , event.data])

    }

    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: "join",
        payload: {
          roomId: "surya"
        }
      }))
    }
    wsRef.current = ws;
    
  },[])

  function handleMessageSend() {
    wsRef.current?.send(JSON.stringify({
      type: "chat",
      payload: {
        message: inputRef.current?.value
      }
    }))
  }

  return (
    <div>
      <div className="flex flex-col h-screen bg-slate-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-slate-200 p-4">
          <h1 className="text-xl font-semibold text-slate-800">Chat Room</h1>
          <p className="text-sm text-slate-500">Room: surya</p>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                  index % 2 === 0
                    ? 'bg-white text-slate-800 border border-slate-200'
                    : 'bg-blue-600 text-white'
                }`}
              >
                <p className="text-sm break-words">{msg}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-slate-200 p-4">
          <div className="flex gap-2 max-w-4xl mx-auto">
            <input
            ref={inputRef}
              type="text"
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button onClick={handleMessageSend} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App