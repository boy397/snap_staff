export interface Project {
  _id: string
  name: string
  status: 'active' | 'pending' | 'completed' | string
  duration: string
  description: string
  members: {
    role: string
    userId: string
    _id: string
  }[]
  communityId: string
  taskIds: string[]
  createdAt: string
  updatedAt: string
  __v: number
}

export interface Community {
  _id: string
  name: string
  description: string
  members: string[]
  lastMessageAt: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface ChatMessage {
  _id: string
  localId?: string
  message: string
  sender: {
    userid?: string
    id?: string
    name: string
    type: string
  }
  replyTo?: string | null
  replies: ChatMessage[]
  createdAt: string
  updatedAt: string
  __v: number
  status?: "sending" | "error"
}