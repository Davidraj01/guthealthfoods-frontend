import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { api } from '../lib/api';
import { BRAND } from '../lib/config';
import { whatsappHelloUrl } from '../lib/whatsapp';

const WELCOME = {
  role: 'model',
  text: "Hi! I'm the Gut Health Foods assistant. Ask me about our oil-free roasted mixes, broken cashew packs, no-sugar laddus, delivery charges, or bulk gifting!",
};

const QUICK_PROMPTS = [
  'Best oil-free snack?',
  'Do laddus have sugar?',
  'Delivery charges?',
  'Bulk order quote',
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, busy, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 180);
  }, [open]);

  const send = async (textOverride) => {
    const text = String(textOverride ?? input).trim();
    if (!text || busy) return;

    setInput('');
    setError('');
    const history = messages
      .filter((m) => m !== WELCOME)
      .slice(-10)
      .map(({ role, text: t }) => ({ role, text: t }));

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setBusy(true);

    try {
      const { reply } = await api.chat(text, history);
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
    } catch (err) {
      setError(err.message || 'Could not reach the assistant right now.');
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send();
  };

  const clearChat = () => {
    setMessages([WELCOME]);
    setError('');
  };

  return (
    <>
      {/* Floating circular branded AI chatbot logo button */}
      <div className="group fixed bottom-20 right-4 z-40 flex items-center gap-2 sm:right-6">
        {!open && (
          <span
            aria-hidden
            className="pointer-events-none hidden rounded-full bg-forest-dark/90 px-3 py-1 font-display text-xs font-bold text-cream opacity-0 shadow-md backdrop-blur transition-opacity duration-200 group-hover:opacity-100 sm:inline-block"
          >
            Ask AI
          </span>
        )}
        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close AI chat assistant' : 'Open AI chat assistant'}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.93 }}
          className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#1E5C22] to-[#14360F] text-cream shadow-lift ring-2 ring-gold transition sm:h-14 sm:w-14"
        >
          {open ? (
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          ) : (
            <>
              <img
                src="/images/logo.jpg"
                alt="Gut Health Foods AI Chatbot"
                className="h-full w-full rounded-full object-cover p-0.5"
              />
              {/* Live green online dot */}
              <span
                aria-hidden
                className="absolute -bottom-0.5 right-0.5 h-3 w-3 rounded-full bg-[#22C55E] ring-2 ring-white"
              />
            </>
          )}
        </motion.button>
      </div>

      {/* Responsive chat panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-label="Gut Health Foods AI Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed inset-x-3 bottom-36 z-50 flex h-[min(520px,calc(100svh-165px))] flex-col overflow-hidden rounded-3xl border border-forest/15 bg-cream shadow-2xl sm:inset-x-auto sm:right-6 sm:w-[380px]"
          >
            {/* Header */}
            <header className="flex items-center justify-between bg-gradient-to-r from-[#14360F] to-[#2A5C21] px-4 py-3.5 text-cream">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/logo.jpg"
                  alt={BRAND.name}
                  className="h-9 w-9 rounded-full bg-white object-cover ring-2 ring-gold/70"
                />
                <div>
                  <p className="font-display text-sm font-extrabold leading-tight text-white">
                    Gut Health Assistant
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] text-white/80">
                    <span className="h-2 w-2 rounded-full bg-[#6EE76E]" aria-hidden />
                    Powered by Gemini AI
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  title="Restart chat"
                  aria-label="Restart chat"
                  className="grid h-8 w-8 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="grid h-8 w-8 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Messages area */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => {
                const isUser = m.role === 'user';
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm ${
                        isUser
                          ? 'rounded-br-sm bg-forest text-cream'
                          : 'rounded-bl-sm border border-forest/10 bg-white text-forest-dark'
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                );
              })}

              {/* Quick suggestion chips on initial state */}
              {messages.length === 1 && !busy && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => send(q)}
                      className="rounded-full border border-forest/20 bg-white px-3 py-1.5 text-[11px] font-semibold text-forest transition hover:border-forest hover:bg-[#EEF4EC]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Typing indicator */}
              {busy && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-forest/10 bg-white px-4 py-3 shadow-sm">
                    {[0, 0.15, 0.3].map((delay) => (
                      <motion.span
                        key={delay}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.65, delay }}
                        className="h-2 w-2 rounded-full bg-forest/60"
                      />
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <div className="space-y-2 rounded-2xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  <p>{error}</p>
                  <a
                    href={whatsappHelloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#1E5C22] underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Chat with us on WhatsApp instead
                  </a>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-forest/10 bg-white px-3 py-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about snacks, prices, orders..."
                maxLength={1000}
                className="flex-1 rounded-full border border-roast/20 bg-cream px-4 py-2 text-xs text-forest-dark outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15 sm:text-[13px]"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send message"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#C45328] text-white shadow transition hover:bg-[#A6421D] disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
