import { useCallback, useEffect, useRef, useState } from 'react';
import { MASCOT_NAME } from '@/lib/brand';

const lines = [
  MASCOT_NAME + ', can we move the meeting to ten?',
  'I have a call at ten. How about ten thirty?',
  'Oh! Ten thirty works for me.',
];
const shots = ['request', 'reply', 'conversation'] as const;

// Cue points in the static dialogue, including the pause between turns.
const replyAt = 2.7;
const answerAt = 6.15;

function meetingAudio() {
  if (process.env.NEXT_PUBLIC_MEETING_AUDIO) return process.env.NEXT_PUBLIC_MEETING_AUDIO;
  return null;
}

export function useDemo() {
  const [playing, setPlaying] = useState(false);
  const [shot, setShot] = useState<(typeof shots)[number]>('conversation');
  const [elapsed, setElapsed] = useState(0);
  const [note, setNote] = useState('');
  const recording = useRef<HTMLAudioElement | null>(null);
  const cancel = useRef<(() => void) | null>(null);
  const stop = useCallback(() => {
    cancel.current?.();
    cancel.current = null;
    setPlaying(false);
    setShot('conversation');
    setNote('');
    setElapsed(0);
  }, []);
  useEffect(() => {
    function visibility() {
      if (document.hidden && cancel.current) stop();
    }
    document.addEventListener('visibilitychange', visibility);
    return () => {
      document.removeEventListener('visibilitychange', visibility);
      cancel.current?.();
    };
  }, [stop]);
  function play(speaking: boolean) {
    if (cancel.current) {
      stop();
      return;
    }
    const synth = window.speechSynthesis;
    let timer: number,
      closed = false,
      utterance: SpeechSynthesisUtterance | undefined;
    const clock = speaking ? window.setInterval(() => setElapsed((t) => t + 1), 1000) : undefined;
    setPlaying(true);
    cancel.current = () => {
      closed = true;
      window.clearTimeout(timer);
      window.clearInterval(clock);
      if (utterance) synth?.cancel();
    };
    function say(i: number) {
      const text = speaking ? 'Ten thirty works for me.' : lines[i];
      if (!speaking) setShot(shots[i]);
      setNote(text);
      let finished = false;
      function next() {
        if (closed || finished) return;
        finished = true;
        window.clearTimeout(timer);
        if (i < 2) {
          timer = window.setTimeout(() => say(i + 1), 220);
          return;
        }
        stop();
        setNote(
          speaking ? 'Simulasi selesai.' : 'Percakapan selesai. Lihat feedback ' + MASCOT_NAME + '.',
        );
      }
      function fallback() {
        if (closed || finished) return;
        window.clearTimeout(timer);
        setNote('Audio tidak tersedia. ' + text);
        timer = window.setTimeout(next, 2700);
      }
      if (!synth || !window.SpeechSynthesisUtterance) {
        fallback();
        return;
      }
      try {
        utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.93;
        utterance.pitch = i === 1 ? 1.12 : 0.96;
        utterance.onend = next;
        utterance.onerror = fallback;
        utterance.onstart = () => {
          if (!closed && !finished) {
            window.clearTimeout(timer);
            timer = window.setTimeout(next, 6500);
          }
        };
        timer = window.setTimeout(fallback, 4800);
        synth.speak(utterance);
      } catch {
        fallback();
      }
    }
    // Keep the speaking exercise independent of the conversation player.
    const src = speaking ? null : meetingAudio();
    if (!src) {
      say(speaking ? 2 : 0);
      return;
    }

    const audio = (recording.current ??= new Audio(src));
    const sync = () => {
      const i = audio.currentTime >= answerAt ? 2 : audio.currentTime >= replyAt ? 1 : 0;
      setShot(shots[i]);
      setNote(lines[i]);
    };
    const detach = () => {
      audio.ontimeupdate = audio.onended = audio.onerror = null;
      audio.pause();
    };
    const cancelSpeech = cancel.current;
    cancel.current = () => {
      detach();
      cancelSpeech();
    };
    const fallback = () => {
      if (closed || recording.current !== audio) return;
      detach();
      recording.current = null;
      say(0);
    };

    audio.ontimeupdate = sync;
    audio.onended = () => {
      stop();
      setNote('Percakapan selesai. Lihat feedback ' + MASCOT_NAME + '.');
    };
    audio.onerror = fallback;
    audio.currentTime = 0;
    sync();
    void audio.play().catch(fallback);
  }
  return { playing, shot, elapsed, note, setNote, stop, play };
}
