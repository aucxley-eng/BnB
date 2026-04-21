import { MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = '254701829620'

export default function WhatsAppButton({ size = 'md', showText = false }) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  }
  
  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }
  
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        ${sizeClasses[size]} 
        bg-[#25D366] hover:bg-[#20BD5A] rounded-full 
        flex items-center justify-center 
        transition-all duration-200 hover:scale-110 shadow-lg
        ${showText ? 'space-x-2 px-4 rounded-full' : ''}
      `}
    >
      <MessageCircle className={`${iconSizes[size]} text-white`} />
      {showText && <span className="text-white text-sm font-medium">Chat</span>}
    </a>
  )
}