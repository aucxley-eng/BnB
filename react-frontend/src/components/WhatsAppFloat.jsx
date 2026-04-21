import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

const WHATSAPP_NUMBER = '254701829620'

export default function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-2xl w-72 p-4 animate-scale-in">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-charcoal">FindBnB Support</h4>
              <p className="text-sm text-gray-500 mt-1">
                Hi! How can we help you today? We're available for quick chats!
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block w-full bg-[#25D366] text-white text-center py-3 rounded-xl font-medium hover:bg-[#20BD5A] transition"
          >
            Start Chat
          </a>
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          ${isOpen ? 'bg-gray-600' : 'bg-[#25D366]'} 
          w-14 h-14 rounded-full 
          flex items-center justify-center 
          shadow-2xl hover:scale-110 transition-all duration-200
        `}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white" />
        )}
      </button>
    </div>
  )
}