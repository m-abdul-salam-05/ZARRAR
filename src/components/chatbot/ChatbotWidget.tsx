import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHATBOT_PRESETS } from '../../data/products';
import { SITE_CONFIG } from '../../data/siteConfig';
import { buildWhatsAppUrl } from '../../utils/format';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: 'Welcome to ZARRAR Customer Care. Select a topic below or type a question for quick FAQ guidance. Note: automated responses are powered by our local FAQ guide and can be connected to live support later.',
};

/**
 * Resolves user questions locally against predefined FAQs.
 * Structured as a standalone function so a real API/LLM endpoint can replace it later.
 */
function resolveFaqReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('order') || q.includes('buy') || q.includes('place')) {
    return CHATBOT_PRESETS[0].answer;
  }
  if (q.includes('cod') || q.includes('cash')) {
    return CHATBOT_PRESETS[2].answer;
  }
  if (q.includes('pay') || q.includes('jazz') || q.includes('easy') || q.includes('bank')) {
    return CHATBOT_PRESETS[1].answer;
  }
  if (q.includes('deliver') || q.includes('ship') || q.includes('long') || q.includes('days')) {
    return CHATBOT_PRESETS[3].answer;
  }
  if (q.includes('track')) {
    return CHATBOT_PRESETS[4].answer;
  }
  if (q.includes('return') || q.includes('exchange') || q.includes('refund')) {
    return CHATBOT_PRESETS[5].answer;
  }
  if (q.includes('gift') || q.includes('bundle') || q.includes('box')) {
    return CHATBOT_PRESETS[6].answer;
  }
  return `Thanks for your message. This FAQ concierge answers common questions about orders, delivery across Pakistan, Cash on Delivery, gift sets, and returns. For personalized help, message our team directly on WhatsApp at ${SITE_CONFIG.whatsappDisplay}.`;
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendText = (text: string, presetAnswer?: string) => {
    const clean = text.trim();
    if (!clean) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: presetAnswer ?? resolveFaqReply(clean),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setDraft('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendText(draft);
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Customer support FAQ chat"
            className="mb-3 flex h-[470px] max-h-[75vh] w-[calc(100vw-2rem)] sm:w-[360px] flex-col border border-[#CEC6B9] bg-[#FAF9F6] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E4DFD6] bg-[#181715] px-4 py-3.5 text-[#FAF9F6]">
              <div>
                <p className="font-display text-lg tracking-[0.14em] leading-none">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="mt-1 text-[11px] text-[#CEC6B9]">
                  FAQ Support Guide
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close support chat"
                className="flex h-8 w-8 items-center justify-center text-[#CEC6B9] hover:text-[#FAF9F6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#FAF9F6]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.sender === 'user' ? 'flex justify-end' : 'flex justify-start'
                  }
                >
                  <div
                    className={
                      msg.sender === 'user'
                        ? 'max-w-[85%] bg-[#181715] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#FAF9F6]'
                        : 'max-w-[88%] border border-[#E4DFD6] bg-[#F2EFEA] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#181715]'
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Suggested Questions */}
              <div className="pt-2">
                <p className="text-[11px] tracking-[0.06em] text-[#706A61] mb-2">
                  SUGGESTED QUESTIONS
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {CHATBOT_PRESETS.map((item) => (
                    <button
                      key={item.question}
                      type="button"
                      onClick={() => sendText(item.question, item.answer)}
                      className="border border-[#CEC6B9] bg-[#FAF9F6] px-2.5 py-1.5 text-left text-[11px] text-[#181715] transition-colors hover:border-[#181715] hover:bg-[#F2EFEA] cursor-pointer"
                    >
                      {item.question}
                    </button>
                  ))}
                </div>
              </div>
              <div ref={endRef} />
            </div>

            {/* WhatsApp shortcut + Input */}
            <div className="border-t border-[#E4DFD6] bg-[#FAF9F6]">
              <div className="px-4 py-2 bg-[#F2EFEA] border-b border-[#E4DFD6] flex items-center justify-between text-[11px] text-[#544F48]">
                <span>Need direct assistance?</span>
                <a
                  href={buildWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#181715] underline underline-offset-2 hover:text-[#7D6344]"
                >
                  Open WhatsApp
                </a>
              </div>
              <form onSubmit={handleSubmit} className="flex items-center gap-2 p-3">
                <label htmlFor="faq-chat-input" className="sr-only">
                  Ask a question
                </label>
                <input
                  id="faq-chat-input"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a question..."
                  className="h-10 flex-1 border border-[#CEC6B9] bg-[#FAF9F6] px-3 text-sm text-[#181715] placeholder:text-[#827B71] focus:border-[#181715] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#181715] text-[#FAF9F6] transition-colors hover:bg-[#33302B] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close support chat' : 'Open FAQ support chat'}
        className="flex h-12 w-12 items-center justify-center bg-[#181715] text-[#FAF9F6] shadow-lg transition-transform duration-150 hover:scale-[1.04] hover:bg-[#33302B] cursor-pointer"
      >
        {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5 stroke-[1.6]" />}
      </button>
    </div>
  );
}
