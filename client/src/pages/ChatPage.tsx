import { useState, useEffect } from "react"
import { useLocation } from "react-router-dom"
import Input from "../components/Input"

export default function ChatPage() {
  const location = useLocation()
  const [messages, setMessages] = useState<string[]>([])
  const [fileContext, setFileContext] = useState<{ name: string; content: string } | null>(null)

  useEffect(() => {
    if (location.state?.fileContent) {
      setFileContext({
        name: location.state.fileName,
        content: location.state.fileContent
      })
      setMessages([
        `I have processed the file "${location.state.fileName}". You can now ask me questions about its content.`
      ])
    }
  }, [location.state])

  const handleSend = (message: string) => {
    setMessages((prev) => [...prev, message])
    console.log("Sending message:", message)
  }

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            Start a conversation...
          </div>
        ) : (
          messages.map((msg, i) => (
            <div key={i} className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg max-w-3xl mx-auto whitespace-pre-wrap">
              {msg}
            </div>
          ))
        )}
      </div>

      <div className="p-4 pt-0 max-w-3xl mx-auto w-full">
        {fileContext && (
          <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-200 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {fileContext.name}
              </h3>
              <button
                onClick={() => setFileContext(null)}
                className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-300 max-h-32 overflow-y-auto whitespace-pre-wrap font-mono bg-white/50 dark:bg-black/20 p-2 rounded">
              {fileContext.content}
            </div>
          </div>
        )}
        <Input onSend={handleSend} />
      </div>
    </div>
  )
}
