interface Message {
  id: string
  content: string
  user_id: string
  username: string
  created_at: string
  encrypted: boolean
}

interface MessageListProps {
  messages: Message[]
  currentUserId: string
}

export function MessageList({ messages, currentUserId }: MessageListProps) {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-gray-500">
          <p>No messages yet. Start the conversation!</p>
        </div>
      ) : (
        messages.map((message) => {
          const isOwn = message.user_id === currentUserId
          return (
            <div
              key={message.id}
              className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  isOwn
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-900 border border-gray-200'
                }`}
              >
                {!isOwn && (
                  <div className="text-xs font-semibold mb-1 opacity-75">
                    {message.username}
                  </div>
                )}
                <div className="text-sm">{message.content}</div>
                <div className="text-xs mt-1 opacity-75">
                  {new Date(message.created_at).toLocaleTimeString()}
                  {message.encrypted && (
                    <span className="mr-2">🔒</span>
                  )}
                </div>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}

