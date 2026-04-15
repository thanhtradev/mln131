import { useRef, useCallback } from 'react'

let audioCtx = null

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

export function useAudio() {
  const ambientRef = useRef(null)
  const mutedRef = useRef(false)

  const initAmbient = useCallback(() => {
    if (ambientRef.current) return
    const ctx = getAudioContext()
    const bufferSize = ctx.sampleRate * 2
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let lastOut = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      data[i] = (lastOut + 0.02 * white) / 1.02
      lastOut = data[i]
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    const gainNode = ctx.createGain()
    gainNode.gain.value = 0.04
    source.connect(gainNode)
    gainNode.connect(ctx.destination)
    source.start()
    ambientRef.current = { source, gainNode }
  }, [])

  const playPaperRustle = useCallback(() => {
    if (mutedRef.current) return
    const ctx = getAudioContext()
    const bufferSize = Math.floor(ctx.sampleRate * 0.15)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const highpass = ctx.createBiquadFilter()
    highpass.type = 'highpass'
    highpass.frequency.value = 2000
    const gainNode = ctx.createGain()
    gainNode.gain.value = 0.3
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
    source.connect(highpass)
    highpass.connect(gainNode)
    gainNode.connect(ctx.destination)
    source.start()
  }, [])

  const playTypewriter = useCallback(() => {
    if (mutedRef.current) return
    const ctx = getAudioContext()
    for (let i = 0; i < 3; i++) {
      const osc = ctx.createOscillator()
      const gainNode = ctx.createGain()
      osc.type = 'square'
      osc.frequency.value = 1200
      gainNode.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.08)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.03)
      osc.connect(gainNode)
      gainNode.connect(ctx.destination)
      osc.start(ctx.currentTime + i * 0.08)
      osc.stop(ctx.currentTime + i * 0.08 + 0.03)
    }
  }, [])

  // C5 → E5 → G5 (523.25 → 659.25 → 783.99)
  const playCorrect = useCallback(() => {
    if (mutedRef.current) return
    const ctx = getAudioContext()
    const notes = [523.25, 659.25, 783.99]
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gainNode = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gainNode.gain.setValueAtTime(0.35, ctx.currentTime + i * 0.25)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.25 + 0.25)
      osc.connect(gainNode)
      gainNode.connect(ctx.destination)
      osc.start(ctx.currentTime + i * 0.25)
      osc.stop(ctx.currentTime + i * 0.25 + 0.25)
    })
  }, [])

  const playWrong = useCallback(() => {
    if (mutedRef.current) return
    const ctx = getAudioContext()
    const notes = [196, 130.81]
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gainNode = ctx.createGain()
      osc.type = 'sawtooth'
      osc.frequency.value = freq
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.4)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.4 + 0.4)
      osc.connect(gainNode)
      gainNode.connect(ctx.destination)
      osc.start(ctx.currentTime + i * 0.4)
      osc.stop(ctx.currentTime + i * 0.4 + 0.4)
    })
  }, [])

  const playStamp = useCallback(() => {
    if (mutedRef.current) return
    const ctx = getAudioContext()
    const thud = ctx.createOscillator()
    const thudGain = ctx.createGain()
    thud.type = 'sine'
    thud.frequency.setValueAtTime(80, ctx.currentTime)
    thud.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.2)
    thudGain.gain.setValueAtTime(0.6, ctx.currentTime)
    thudGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2)
    thud.connect(thudGain)
    thudGain.connect(ctx.destination)
    thud.start()
    thud.stop(ctx.currentTime + 0.2)

    const click = ctx.createOscillator()
    const clickGain = ctx.createGain()
    click.type = 'sine'
    click.frequency.value = 2000
    clickGain.gain.setValueAtTime(0.3, ctx.currentTime)
    clickGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
    click.connect(clickGain)
    clickGain.connect(ctx.destination)
    click.start()
    click.stop(ctx.currentTime + 0.05)
  }, [])

  const playCaseClose = useCallback(() => {
    if (mutedRef.current) return
    const ctx = getAudioContext()
    const chord = [130.81, 196, 261.63]
    chord.forEach((freq) => {
      const osc = ctx.createOscillator()
      const gainNode = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gainNode.gain.setValueAtTime(0.4, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2)
      osc.connect(gainNode)
      gainNode.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 2)
    })
  }, [])

  // 3 knocks for Phase 4 intro
  const playKnock = useCallback(() => {
    if (mutedRef.current) return
    const ctx = getAudioContext()
    for (let i = 0; i < 3; i++) {
      const osc = ctx.createOscillator()
      const gainNode = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(110, ctx.currentTime + i * 0.35)
      osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + i * 0.35 + 0.15)
      gainNode.gain.setValueAtTime(0.6, ctx.currentTime + i * 0.35)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.35 + 0.15)
      osc.connect(gainNode)
      gainNode.connect(ctx.destination)
      osc.start(ctx.currentTime + i * 0.35)
      osc.stop(ctx.currentTime + i * 0.35 + 0.15)
    }
  }, [])

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current
    if (ambientRef.current) {
      ambientRef.current.gainNode.gain.value = mutedRef.current ? 0 : 0.04
    }
    return mutedRef.current
  }, [])

  const isMuted = useCallback(() => mutedRef.current, [])

  return {
    initAmbient,
    playPaperRustle,
    playTypewriter,
    playCorrect,
    playWrong,
    playStamp,
    playCaseClose,
    playKnock,
    toggleMute,
    isMuted,
  }
}
