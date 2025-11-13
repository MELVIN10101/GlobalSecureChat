import { useEffect, useState, useRef } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { CryptoService, EncryptionLog } from '../../lib/crypto'
import { MessageInput } from './MessageInput'
import { MessageList } from './MessageList'
import { EncryptionLogs } from './EncryptionLogs'
import { UserList } from './UserList'

interface Message {
  id: string
  content: string
  user_id: string
  username: string
  recipient_id?: string
  created_at: string
  encrypted: boolean
}

interface OnlineUser {
  user_id: string
  username: string
  online_at: string
}

export function ChatRoom() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>([])
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([])
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [aesKey, setAesKey] = useState<string | null>(null)
  const [logs, setLogs] = useState<EncryptionLog[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!user) return

    const key = CryptoService.getOrCreateAESKey()
    setAesKey(key)
  }, [user])

  useEffect(() => {
    if (!user || !aesKey) return

    const fetchMessages = async () => {
      let query = supabase
        .from('messages')
        .select('*, profiles(username)')
        .order('created_at', { ascending: true })

      if (selectedUser) {
        query = query.or(`and(user_id.eq.${user.id},recipient_id.eq.${selectedUser}),and(user_id.eq.${selectedUser},recipient_id.eq.${user.id})`)
      } else {
        query = query.is('recipient_id', null)
      }

      const { data, error } = await query.limit(100)

      if (error) {
        console.error('Error fetching messages:', error)
        return
      }

      if (data) {
        const decryptedMessages = data.map((msg: any) => {
          try {
            const decryptedContent = msg.encrypted
              ? CryptoService.decryptAES(msg.content, aesKey)
              : msg.content
            return {
              id: msg.id,
              content: decryptedContent,
              user_id: msg.user_id,
              username: msg.profiles?.username || 'Unknown',
              recipient_id: msg.recipient_id,
              created_at: msg.created_at,
              encrypted: msg.encrypted
            }
          } catch (err) {
            return {
              id: msg.id,
              content: '[Decryption failed]',
              user_id: msg.user_id,
              username: msg.profiles?.username || 'Unknown',
              recipient_id: msg.recipient_id,
              created_at: msg.created_at,
              encrypted: true
            }
          }
        })
        setMessages(decryptedMessages)
      }
    }

    fetchMessages()

    const channel = supabase
      .channel('messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages'
        },
        async (payload) => {
          const newMsg = payload.new as any
          
          const shouldShow = selectedUser
            ? (newMsg.user_id === selectedUser && newMsg.recipient_id === user.id) ||
              (newMsg.user_id === user.id && newMsg.recipient_id === selectedUser)
            : !newMsg.recipient_id

          if (!shouldShow) return

          const { data: profile } = await supabase
            .from('profiles')
            .select('username')
            .eq('id', newMsg.user_id)
            .single()

          let decryptedContent = newMsg.content
          if (newMsg.encrypted && aesKey) {
            try {
              decryptedContent = CryptoService.decryptAES(newMsg.content, aesKey)
            } catch (err) {
              decryptedContent = '[Decryption failed]'
            }
          }

          setMessages((prev) => [
            ...prev,
            {
              id: newMsg.id,
              content: decryptedContent,
              user_id: newMsg.user_id,
              username: profile?.username || 'Unknown',
              recipient_id: newMsg.recipient_id,
              created_at: newMsg.created_at,
              encrypted: newMsg.encrypted
            }
          ])
        }
      )
      .subscribe()

    const presenceChannel = supabase.channel('online-users')
      .on('presence', { event: 'sync' }, () => {
        const state = presenceChannel.presenceState()
        const users = Object.values(state).flat() as OnlineUser[]
        setOnlineUsers(users.filter((u: any) => u.user_id !== user.id))
      })
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        setOnlineUsers((prev) => {
          const newUsers = newPresences.filter((u: any) => u.user_id !== user.id) as OnlineUser[]
          return [...prev, ...newUsers]
        })
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        setOnlineUsers((prev) => prev.filter((u) => u.user_id !== leftPresences[0]?.user_id))
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await presenceChannel.track({
            user_id: user.id,
            username: user.username,
            online_at: new Date().toISOString()
          })
        }
      })

    return () => {
      supabase.removeChannel(channel)
      supabase.removeChannel(presenceChannel)
    }
  }, [user, aesKey, selectedUser])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async (content: string, encrypted: boolean) => {
    if (!user || !content.trim() || !aesKey) return

    try {
      let finalContent = content
      if (encrypted) {
        finalContent = CryptoService.encryptAES(content, aesKey)
      }

      const { error } = await supabase.from('messages').insert({
        content: finalContent,
        user_id: user.id,
        recipient_id: selectedUser || null,
        encrypted: encrypted
      })

      if (error) throw error
      setLogs(CryptoService.getLogs())
    } catch (err) {
      console.error('Error sending message:', err)
    }
  }

  const handleLogout = async () => {
    try {
      await signOut()
      navigate('/login')
    } catch (err) {
      console.error('Error signing out:', err)
    }
  }

  const handleSelectUser = (userId: string | null) => {
    setSelectedUser(userId)
    setMessages([])
  }

  if (!user) return null

  return (
    <div className="flex h-screen bg-gray-50">
      <UserList 
        users={onlineUsers} 
        currentUserId={user.id}
        selectedUserId={selectedUser}
        onSelectUser={handleSelectUser}
        onSelectPublic={() => handleSelectUser(null)}
      />
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {selectedUser 
                  ? `Chat with ${onlineUsers.find(u => u.user_id === selectedUser)?.username || 'User'}`
                  : 'Global Secure Chat'
                }
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {selectedUser ? 'Private conversation' : 'Public chat room'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {user.username}
              </span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-hidden flex">
          <div className="flex-1 flex flex-col">
            <MessageList messages={messages} currentUserId={user.id} />
            <div ref={messagesEndRef} />
            <MessageInput onSend={handleSendMessage} />
          </div>
          <EncryptionLogs logs={logs} />
        </div>
      </div>
    </div>
  )
}
