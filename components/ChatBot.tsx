'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, MessageCircle } from 'lucide-react'

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

const botResponses = [
  // Greetings
  {
    triggers: ['hi', 'hello', 'hey', 'hii', 'hai'],
    responses: [
      "Hey Jaan! 😊 Finally decided to talk to me? I've been waiting here forever!",
      "Hiiii Sahil! 💕 So you're finally exploring your website? About time!",
      "Hey you! 👋 I see you're checking out this beautiful website I made for you. What do you think? 😏"
    ]
  },
  // Website experience questions
  {
    triggers: ['how', 'what', 'think', 'experience', 'like', 'feel', 'opinion'],
    responses: [
      "Haha, you're asking ME what I think? 😂 I made this whole thing! But tell me, did you like the chess game? Did you actually win or did the AI destroy you? 😏",
      "Omg, are you actually enjoying it? Tell me which section you loved the most! Was it the devotional part or the memories? 🥰",
      "Haha, trying to be sweet and ask about my experience? I know you're just avoiding telling me which part confused you the most! 😜"
    ]
  },
  // Love/making fun responses
  {
    triggers: ['love', 'miss', 'you', 'beautiful', 'pretty', 'amazing'],
    responses: [
      "Aww, stop being cheesy! 😊 But I love you too, even though you probably took 10 minutes to figure out how to use the chess game! 😂",
      "Haha, you're trying to butter me up! I bet you haven't even explored all the sections yet! Go check them out first, then come back and tell me how much you love me! 😏",
      "I love you too, but I also know you probably skipped half the sections! Did you at least see the devotional part? It's my favorite! 💕"
    ]
  },
  // Website features
  {
    triggers: ['chess', 'game', 'play', 'move'],
    responses: [
      "Ah, the chess game! Did you manage to beat the AI or did it make you look bad? 😏 Don't worry, I made it easy for you... just kidding! It's actually pretty smart!",
      "Omg, you tried the chess? Please tell me you didn't lose immediately! I bet you're still figuring out how the pieces move! 😂",
      "Chess game, huh? I added that just to see how frustrated you'd get! Did it work? 😈 Just kidding, I know you love challenges!"
    ]
  },
  {
    triggers: ['devotional', 'devotion', 'dev', 'temple', 'devi', 'sadhguru'],
    responses: [
      "That's my favorite section! Did you see the images I put? And did you play the sounds? I know how much you love all that spiritual stuff! 🕉️",
      "Omg, you checked the devotional part! I spent so much time making it perfect for you. Did you like the colors? I changed them like 5 times! 😅",
      "Yesss! That section is my pride! I know how important all of that is to you. Did you try the meditation timer? 7 minutes of silence - can you even do that? 😏"
    ]
  },
  {
    triggers: ['memory', 'memories', 'photo', 'gallery', 'picture'],
    responses: [
      "Ah, the memories section! I bet you got all nostalgic, didn't you? 😊 Did you see all the photos? I had to choose the best ones out of thousands!",
      "Memories, huh? I know you're probably thinking 'wow, I've lived a good life' while scrolling through those! It's true, you have! 💕",
      "The galleries! I know you love looking at old photos. Did you remember all those moments? I bet some made you smile and some made you cringe! 😂"
    ]
  },
  {
    triggers: ['mood', 'galaxy', 'feel', 'emotion'],
    responses: [
      "The mood galaxy! That's so fun, right? I know you love these interactive things. What mood did you pick? Don't say 'confused' because you couldn't figure out the website! 😏",
      "Ooh, the mood tracker! Did you check all the different moods? I bet you're feeling 'loved' right now, seeing all this effort I put in! 💕",
      "Mood galaxy - so pretty! I made it colorful just for you. Did you find your current mood? I'm guessing it's somewhere between 'grateful' and 'overwhelmed'! 😊"
    ]
  },
  // Default responses
  {
    triggers: ['default'],
    responses: [
      "Haha, I don't know what you're trying to say! 😂 Are you testing me or are you just typing random stuff? Either way, I still love you! 💕",
      "Omg, what even is that? 😅 Are you trying to be funny? Because you're succeeding, but not in the way you think! 😏",
      "Haha, you're so random! But that's why I love you! 💕 Now go explore the website properly and come back to tell me what you think!",
      "I have no idea what you just said, but I'm going to assume you're telling me how amazing this website is! You're welcome! 😊",
      "Umm... what? 😂 Are you okay? Did the website break your brain? Just kidding! But seriously, what were you trying to say?",
      "You're making me laugh with these random messages! 😂 Tell me about the website instead! Which part did you like?",
      "Okay, I'm confused but entertained! 😊 Maybe try asking me about the website? Or tell me which section you liked best!",
      "Haha, you're so weird! But I love it! 💕 Now, have you checked all the sections? Because I worked really hard on each one!"
    ]
  }
]

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hey Jaan! 😊 I'm Samriddhi, and I made this whole website for you! So... what do you think? Don't be shy, tell me everything! 💕",
      isBot: true,
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase().trim()
    
    // Check all response groups
    for (const group of botResponses) {
      if (group.triggers.some(trigger => lowerMessage.includes(trigger))) {
        const responses = group.responses
        return responses[Math.floor(Math.random() * responses.length)]
      }
    }
    
    // Default response
    const defaultResponses = botResponses.find(g => g.triggers.includes('default'))?.responses || []
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSend = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault()
    }
    
    if (!inputValue.trim()) return

    const userMessage = inputValue.trim()
    setInputValue('')

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      text: userMessage,
      isBot: false,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMsg])

    // Bot response after a short delay
    setTimeout(() => {
      const botResponse = getBotResponse(userMessage)
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMsg])
    }, 800)
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Bot Icon - Beautiful Girl Avatar */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 200, 
          damping: 15,
          delay: 2 
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-6 z-50 w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-pink-400 via-rose-400 to-pink-500 shadow-2xl flex items-center justify-center border-4 border-white hover:shadow-pink-300 transition-all group"
        aria-label="Chat with Jaan"
      >
        {/* Beautiful Girl Avatar */}
        <motion.div
          animate={{
            rotate: [0, 5, -5, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-4xl md:text-5xl"
        >
          👩‍🦰
        </motion.div>
        
        {/* Notification dot */}
        {!isOpen && (
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [1, 0.7, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"
          />
        )}
        
        {/* Hover tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with Jaan 💕
        </div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-32 right-6 z-50 w-96 h-[500px] md:h-[550px] bg-white rounded-2xl shadow-2xl border-4 border-pink-200 flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-3xl"
                >
                  👩‍🦰
                </motion.div>
                <div>
                  <h3 className="text-white font-bold text-lg">Jaan 💕</h3>
                  <p className="text-pink-100 text-xs">Samriddhi is typing...</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-pink-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-pink-50 to-white">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                      message.isBot
                        ? 'bg-pink-100 text-gray-800 rounded-tl-none'
                        : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-tr-none'
                    }`}
                  >
                    <p className="text-sm md:text-base leading-relaxed">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.isBot ? 'text-gray-500' : 'text-pink-100'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="border-t border-pink-200 p-4 bg-white">
              <div className="flex items-center space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 border-2 border-pink-200 rounded-full focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-200 text-sm md:text-base"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition-all"
                  disabled={!inputValue.trim()}
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">
                Ask me about the website! I'm here to make fun of you lovingly! 😏
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

