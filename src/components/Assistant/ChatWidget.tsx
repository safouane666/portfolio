import { Fragment, KeyboardEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { ActionIcon, Text, Textarea, Tooltip } from '@mantine/core';
import { IconBrandWhatsapp, IconMessageChatbot, IconSend2, IconX } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import { CHAT_ENDPOINT, getWhatsAppUrl } from '@/config/contact';
import { Language, useLanguage } from '@/i18n/language';
import classes from './ChatWidget.module.css';

type Role = 'user' | 'assistant';
interface ChatMessage {
  role: Role;
  content: string;
  /** Local-only notices (errors, limits) that are never sent back to the model. */
  local?: boolean;
}

const STORAGE_KEY = 'portfolio-assistant-chat-v1';
const MAX_CHARS = 600;
const MAX_HISTORY = 12;

const COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    greeting: string;
    chips: { how: string; included: string; whatsapp: string; contact: string };
    placeholder: string;
    send: string;
    open: string;
    close: string;
    whatsapp: string;
    blocked: string;
    error: string;
    disclaimer: string;
  }
> = {
  en: {
    title: "Safouane's assistant",
    subtitle: 'AI assistant · replies instantly',
    greeting: "Hi! I'm Safouane's assistant. Ask me about your website, prices or how it works.",
    chips: {
      how: 'How does it work?',
      included: "What's included for $300?",
      whatsapp: 'Talk on WhatsApp',
      contact: 'Contact Safouane',
    },
    placeholder: 'Type your question...',
    send: 'Send',
    open: 'Chat with Safouane\'s assistant',
    close: 'Close chat',
    whatsapp: 'Chat on WhatsApp',
    blocked: 'This chat is closed. You can still reach Safouane through the Contact page.',
    error: 'Sorry, I could not reach the assistant. Please try again, or use the Contact page.',
    disclaimer: 'AI answers can be imperfect. Safouane confirms every detail personally.',
  },
  fr: {
    title: 'Assistant de Safouane',
    subtitle: 'Assistant IA · reponse immediate',
    greeting:
      "Bonjour ! Je suis l'assistant de Safouane. Posez-moi vos questions sur votre site, les tarifs ou le fonctionnement.",
    chips: {
      how: 'Comment ca marche ?',
      included: "Qu'est-ce qui est inclus pour 300 € ?",
      whatsapp: 'Parler sur WhatsApp',
      contact: 'Contacter Safouane',
    },
    placeholder: 'Ecrivez votre question...',
    send: 'Envoyer',
    open: "Discuter avec l'assistant de Safouane",
    close: 'Fermer le chat',
    whatsapp: 'Discuter sur WhatsApp',
    blocked: 'Cette conversation est fermee. Vous pouvez toujours contacter Safouane via la page Contact.',
    error: "Desole, l'assistant est injoignable. Reessayez, ou utilisez la page Contact.",
    disclaimer: "Les reponses de l'IA peuvent etre imparfaites. Safouane confirme chaque detail.",
  },
  es: {
    title: 'Asistente de Safouane',
    subtitle: 'Asistente IA · responde al instante',
    greeting:
      'Hola! Soy el asistente de Safouane. Preguntame sobre tu sitio web, precios o como funciona.',
    chips: {
      how: 'Como funciona?',
      included: 'Que incluye por $300?',
      whatsapp: 'Hablar por WhatsApp',
      contact: 'Contactar a Safouane',
    },
    placeholder: 'Escribe tu pregunta...',
    send: 'Enviar',
    open: 'Chatear con el asistente de Safouane',
    close: 'Cerrar chat',
    whatsapp: 'Chatear por WhatsApp',
    blocked: 'Este chat esta cerrado. Puedes contactar a Safouane en la pagina de Contacto.',
    error: 'Lo siento, no pude contactar al asistente. Intentalo de nuevo o usa la pagina de Contacto.',
    disclaimer: 'Las respuestas de la IA pueden ser imperfectas. Safouane confirma cada detalle.',
  },
};

interface StoredState {
  messages: ChatMessage[];
  blocked: boolean;
}

function loadState(): StoredState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { messages: [], blocked: false };
    const parsed = JSON.parse(raw) as StoredState;
    const messages = Array.isArray(parsed.messages)
      ? parsed.messages.filter(
          (m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string'
        )
      : [];
    return { messages: messages.slice(-40), blocked: parsed.blocked === true };
  } catch {
    return { messages: [], blocked: false };
  }
}

/** Renders plain text with clickable links (http(s) URLs and emails). */
function linkify(text: string): ReactNode[] {
  const parts = text.split(/(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g);
  return parts.map((part, i) => {
    if (/^https?:\/\//.test(part)) {
      const clean = part.replace(/[.,;:!?]+$/, '');
      const trail = part.slice(clean.length);
      return (
        <Fragment key={i}>
          <a href={clean} target="_blank" rel="noopener noreferrer">
            {clean}
          </a>
          {trail}
        </Fragment>
      );
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(part)) {
      const clean = part.replace(/[.]+$/, '');
      return (
        <Fragment key={i}>
          <a href={`mailto:${clean}`}>{clean}</a>
          {part.slice(clean.length)}
        </Fragment>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function ChatWidget() {
  const { language } = useLanguage();
  const t = COPY[language];
  const whatsappUrl = getWhatsAppUrl();

  const [open, setOpen] = useState(false);
  const [{ messages, blocked }, setState] = useState<StoredState>(loadState);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ messages, blocked }));
    } catch {
      /* storage unavailable */
    }
  }, [messages, blocked]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [open, messages, sending]);

  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const send = async (text: string) => {
    const content = text.trim().slice(0, MAX_CHARS);
    if (!content || sending || blocked) return;

    const next: ChatMessage[] = [...messages, { role: 'user', content }];
    setState((s) => ({ ...s, messages: next }));
    setInput('');
    setSending(true);

    const history = next
      .filter((m) => !m.local)
      .slice(-MAX_HISTORY)
      .map(({ role, content: c }) => ({ role, content: c }));

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang: language, messages: history }),
      });
      let data: { reply?: unknown; blocked?: unknown; error?: unknown } = {};
      try {
        data = await res.json();
      } catch {
        /* non-JSON response */
      }
      const reply = typeof data.reply === 'string' && data.reply.trim() ? data.reply.trim() : '';

      if (data.blocked === true) {
        setState((s) => ({
          blocked: true,
          messages: [...s.messages, { role: 'assistant', content: reply || t.blocked, local: true }],
        }));
      } else if (res.ok && reply && !data.error) {
        setState((s) => ({ ...s, messages: [...s.messages, { role: 'assistant', content: reply }] }));
      } else {
        setState((s) => ({
          ...s,
          messages: [...s.messages, { role: 'assistant', content: reply || t.error, local: true }],
        }));
      }
    } catch {
      setState((s) => ({
        ...s,
        messages: [...s.messages, { role: 'assistant', content: t.error, local: true }],
      }));
    } finally {
      setSending(false);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  };

  const hasUserMessage = messages.some((m) => m.role === 'user');

  return (
    <>
      <div className={classes.launchers} data-open={open || undefined}>
        {whatsappUrl && (
          <Tooltip label={t.whatsapp} position="left" withArrow>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${classes.bubble} ${classes.whatsapp}`}
              aria-label={t.whatsapp}
            >
              <IconBrandWhatsapp size={26} />
            </a>
          </Tooltip>
        )}
        <button
          type="button"
          className={`${classes.bubble} ${classes.chatLauncher}`}
          aria-label={open ? t.close : t.open}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <IconX size={26} /> : <IconMessageChatbot size={28} />}
        </button>
      </div>

      {open && (
        <section className={classes.panel} role="dialog" aria-label={t.title}>
          <header className={classes.header}>
            <div className={classes.avatar}>
              <IconMessageChatbot size={22} />
            </div>
            <div className={classes.headerText}>
              <Text fw={700} size="sm" lh={1.2}>
                {t.title}
              </Text>
              <Text size="xs" c="dimmed" lh={1.3}>
                {t.subtitle}
              </Text>
            </div>
            <ActionIcon
              variant="subtle"
              color="gray"
              radius="xl"
              size="lg"
              aria-label={t.close}
              onClick={() => setOpen(false)}
            >
              <IconX size={20} />
            </ActionIcon>
          </header>

          <div className={classes.messages} ref={listRef} aria-live="polite">
            <div className={`${classes.msg} ${classes.assistant}`}>{t.greeting}</div>

            {!hasUserMessage && !blocked && (
              <div className={classes.chips}>
                <button type="button" className={classes.chip} onClick={() => send(t.chips.how)}>
                  {t.chips.how}
                </button>
                <button
                  type="button"
                  className={classes.chip}
                  onClick={() => send(t.chips.included)}
                >
                  {t.chips.included}
                </button>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${classes.chip} ${classes.chipWhatsapp}`}
                  >
                    <IconBrandWhatsapp size={16} /> {t.chips.whatsapp}
                  </a>
                ) : (
                  <Link to="/Contact" className={classes.chip} onClick={() => setOpen(false)}>
                    {t.chips.contact}
                  </Link>
                )}
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={`${classes.msg} ${m.role === 'user' ? classes.user : classes.assistant} ${
                  m.local ? classes.notice : ''
                }`}
              >
                {m.role === 'assistant' ? linkify(m.content) : m.content}
              </div>
            ))}

            {sending && (
              <div className={`${classes.msg} ${classes.assistant} ${classes.typing}`} aria-label="...">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <footer className={classes.footer}>
            {blocked ? (
              <Text size="sm" c="dimmed" ta="center" className={classes.blockedNote}>
                {t.blocked}{' '}
                <Link to="/Contact" onClick={() => setOpen(false)}>
                  {t.chips.contact}
                </Link>
              </Text>
            ) : (
              <>
                <div className={classes.inputRow}>
                  <Textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.currentTarget.value)}
                    onKeyDown={onKeyDown}
                    placeholder={t.placeholder}
                    autosize
                    minRows={1}
                    maxRows={4}
                    maxLength={MAX_CHARS}
                    radius="lg"
                    className={classes.input}
                    aria-label={t.placeholder}
                    disabled={sending}
                  />
                  <ActionIcon
                    size={40}
                    radius="xl"
                    color="cyan"
                    variant="filled"
                    aria-label={t.send}
                    onClick={() => send(input)}
                    disabled={!input.trim() || sending}
                  >
                    <IconSend2 size={20} />
                  </ActionIcon>
                </div>
                <Text size="10px" c="dimmed" ta="center" mt={6}>
                  {t.disclaimer}
                </Text>
              </>
            )}
          </footer>
        </section>
      )}
    </>
  );
}
