import { useEffect, useRef, useState } from 'react'
import { translatorService } from '../services/api.js'
import { languages } from '../services/mockData.js'
import { Button, Field, Spinner, SectionTitle } from '../components/ui.jsx'
import './Translator.css'

const quickPhrases = [
  'Take one tablet every morning after food for seven days.',
  'Apply ice to the affected area for 15 minutes twice a day.',
  'Avoid driving after taking this medication as it may cause drowsiness.',
  'Complete the full course of antibiotics even if you feel better.',
]

// Web Speech API is vendor-prefixed in some browsers.
function getSpeechRecognition() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

// Find a SpeechSynthesis voice that best matches a BCP-47 language code.
function pickVoice(targetCode) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null
  const base = targetCode.split('-')[0].toLowerCase()
  return (
    voices.find((v) => v.lang?.toLowerCase() === targetCode.toLowerCase()) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith(base)) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('en')) ||
    voices[0]
  )
}

export default function Translator() {
  const [text, setText] = useState('')
  const [target, setTarget] = useState('hi')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [voiceError, setVoiceError] = useState('')

  const recognitionRef = useRef(null)
  const baseTextRef = useRef('') // text captured so far during a listening session
  const SpeechRecognition = getSpeechRecognition()
  const speechSupported = !!SpeechRecognition
  const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

  // Load voices once (some browsers populate the list asynchronously).
  useEffect(() => {
    if (!ttsSupported) return
    const load = () => window.speechSynthesis.getVoices()
    load()
    window.speechSynthesis.onvoiceschanged = load
    return () => { window.speechSynthesis.onvoiceschanged = null }
  }, [ttsSupported])

  // Stop any pending speech / recognition when unmounting.
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop()
      if (ttsSupported) window.speechSynthesis.cancel()
    }
  }, [ttsSupported])

  function startListening() {
    if (!SpeechRecognition) {
      setVoiceError('Voice input is not supported in this browser. Try Chrome or Edge.')
      return
    }
    setVoiceError('')
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = true
    recognition.continuous = true
    baseTextRef.current = text ? text.trim() + ' ' : ''

    recognition.onresult = (event) => {
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          baseTextRef.current += transcript
        } else {
          interim += transcript
        }
      }
      setText((baseTextRef.current + interim).trim())
    }
    recognition.onerror = (e) => {
      setVoiceError(e.error === 'not-allowed' ? 'Microphone access was blocked.' : 'Voice input failed.')
      setListening(false)
    }
    recognition.onend = () => setListening(false)

    recognition.start()
    recognitionRef.current = recognition
    setListening(true)
  }

  function stopListening() {
    recognitionRef.current?.stop()
    recognitionRef.current = null
    setListening(false)
  }

  function speakTranslation() {
    if (!ttsSupported) {
      setVoiceError('Voice playback is not supported in this browser.')
      return
    }
    if (!result?.translated) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(result.translated)
    const voice = pickVoice(result.targetLang || target)
    if (voice) utterance.voice = voice
    utterance.lang = voice?.lang || result.targetLang || target
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  function stopSpeaking() {
    if (ttsSupported) window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  function translate(e) {
    e?.preventDefault?.()
    if (listening) stopListening()
    if (!text.trim()) {
      setError('Enter some medical instruction to translate.')
      return
    }
    setError('')
    setLoading(true)
    setResult(null)
    translatorService
      .translate({ text: text.trim(), targetLang: target })
      .then(({ data }) => setResult(data))
      .catch((err) => setError(err.message || 'Translation failed'))
      .finally(() => setLoading(false))
  }

  return (
    <div>
      <SectionTitle
        title="Medical Instruction Translator"
        subtitle="Translate dosage and care instructions into the patient’s preferred language. Type or speak the instruction, and play back the translation aloud."
      />
      <div className="translator">
        <div className="translator-input">
          <Field label="Instruction (English)" required>
            <textarea
              className="textarea"
              style={{ minHeight: 180 }}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or dictate a medical instruction in English…"
            />
          </Field>

          <div className="voice-row">
            {!speechSupported ? (
              <span className="voice-hint">Voice input not supported in this browser.</span>
            ) : listening ? (
              <Button variant="danger" onClick={stopListening}>
                <span className="mic-pulse" /> Stop listening
              </Button>
            ) : (
              <Button variant="secondary" onClick={startListening} disabled={loading}>
                <span className="mic-icon">🎤</span> Speak instruction
              </Button>
            )}
            {listening && <span className="voice-hint">Listening… speak your instruction.</span>}
          </div>
          {voiceError && <div className="auth-error">{voiceError}</div>}

          <div className="quick-phrases">
            {quickPhrases.map((p) => (
              <button type="button" key={p} className="quick-phrase" onClick={() => setText(p)}>{p.slice(0, 42)}…</button>
            ))}
          </div>
          <Field label="Translate to">
            <select className="select" value={target} onChange={(e) => setTarget(e.target.value)}>
              {languages.filter((l) => l.code !== 'en').map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </Field>
          <Button onClick={translate} disabled={loading}>{loading ? <><Spinner /> Translating…</> : 'Translate'}</Button>
          {error && <div className="auth-error">{error}</div>}
        </div>
        <div className="translator-output">
          <Field label="Translation">
            <div className={`translator-output-box ${result ? '' : 'placeholder'}`}>
              {loading ? <><Spinner /> Translating…</> : result ? result.translated : 'The translated instruction will appear here.'}
            </div>
          </Field>

          {result && (
            <div className="voice-row">
              {speaking ? (
                <Button variant="danger" onClick={stopSpeaking}>
                  <span className="mic-pulse" /> Stop audio
                </Button>
              ) : (
                <Button variant="secondary" onClick={speakTranslation} disabled={!ttsSupported}>
                  <span className="mic-icon">🔊</span> Play translation
                </Button>
              )}
              <span className="text-sm muted">
                Translated to {languages.find((l) => l.code === result.targetLang)?.label}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
