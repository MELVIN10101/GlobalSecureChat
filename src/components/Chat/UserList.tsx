interface OnlineUser {
  user_id: string
  username: string
  online_at: string
}

interface UserListProps {
  users: OnlineUser[]
  currentUserId: string
  selectedUserId: string | null
  onSelectUser: (userId: string) => void
  onSelectPublic: () => void
}

export function UserList({ users, currentUserId, selectedUserId, onSelectUser, onSelectPublic }: UserListProps) {
  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Online Users
      </h2>
      
      <button
        onClick={onSelectPublic}
        className={`w-full mb-3 p-3 rounded-lg text-left transition duration-200 ${
          selectedUserId === null
            ? 'bg-blue-100 text-blue-900 border-2 border-blue-500'
            : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-2 border-transparent'
        }`}
      >
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="font-medium">Public Chat</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">Everyone can see</p>
      </button>

      <div className="space-y-2">
        {users.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No other users online</p>
        ) : (
          users.map((user) => (
            <button
              key={user.user_id}
              onClick={() => onSelectUser(user.user_id)}
              className={`w-full p-3 rounded-lg text-left transition duration-200 ${
                selectedUserId === user.user_id
                  ? 'bg-blue-100 text-blue-900 border-2 border-blue-500'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-2 border-transparent'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium">{user.username}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Click to message</p>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
