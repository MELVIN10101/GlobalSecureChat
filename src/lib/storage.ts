export interface Message {
  id: string
  content: string
  username: string
  encrypted: boolean
  created_at: string
}

const STORAGE_KEY = 'chat_messages'

export const StorageService = {
  getMessages(): Message[] {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    try {
      return JSON.parse(stored)
    } catch {
      return []
    }
  },

  addMessage(message: Omit<Message, 'id' | 'created_at'>): Message {
    const messages = this.getMessages()
    const newMessage: Message = {
      ...message,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString()
    }
    messages.push(newMessage)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    return newMessage
  },

  clearMessages(): void {
    localStorage.removeItem(STORAGE_KEY)
  }
}

