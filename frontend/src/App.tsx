import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
} from '@chatscope/chat-ui-kit-react'
import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css'

const sendMessage = async (message: string) => {
  const res = await axios.post('http://localhost:3001/api/chat', { message })
  return res.data.response
}

function App() {
  const [messages, setMessages] = useState<
    { direction: 'incoming' | 'outgoing'; message: string }[]
  >([])
  const mutation = useMutation({
    mutationFn: sendMessage,
    onSuccess: (response) => {
      setMessages((prev) => [
        ...prev,
        { direction: 'incoming', message: response },
      ])
    },
  })

  const handleSend = (message: string) => {
    setMessages((prev) => [...prev, { direction: 'outgoing', message }])
    mutation.mutate(message)
  }

  return (
    <div className='h-screen bg-gray-50 flex flex-col'>
      <div className='flex-1 flex flex-col p-4'>
        <div className='w-full max-w-4xl mx-auto flex-1'>
          <MainContainer className='w-full h-full shadow-lg rounded-lg'>
            <ChatContainer>
              <MessageList className='flex-1'>
                {messages.map((msg, idx) => (
                  <Message
                    key={idx}
                    model={{
                      message: msg.message,
                      direction: msg.direction,
                      position: 'normal',
                    }}
                  />
                ))}
              </MessageList>
              <MessageInput
                placeholder='Type your question...'
                onSend={handleSend}
                disabled={mutation.isPending}
              />
            </ChatContainer>
            <div className='mt-2 text-center'>
              {mutation.isPending && (
                <p className='text-gray-600 text-sm'>Thinking...</p>
              )}
              {/* {mutation.isError && (
                <p className='text-red-500 text-sm'>
                  Error: {(mutation.error as Error).message}
                </p>
              )} */}
            </div>
          </MainContainer>
        </div>
      </div>
    </div>
  )
}

export default App
