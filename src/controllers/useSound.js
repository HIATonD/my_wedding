import { useEffect, useRef, useState } from "react";
import { DATA } from "../models/weddingModel";

export function useSound(open) {
  const [sound, setSound] = useState(true);
  const audio = useRef(null);

  // Âm thanh tạo bằng Web Audio, không cần file
  const play = (notes, gap = 0.12, length = 0.5) => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = (audio.current ||= new Ctx());
    ctx.resume();
    notes.forEach((freq, i) => {
      const start = ctx.currentTime + i * gap;
      const osc = ctx.createOscillator();
      const vol = ctx.createGain();
      osc.frequency.value = freq;
      vol.gain.setValueAtTime(0.12, start);
      vol.gain.exponentialRampToValueAtTime(0.001, start + length);
      osc.connect(vol).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + length);
    });
  };

  // Nhạc nền: phát file mp3 nếu có, nếu không thì lặp một đoạn hợp âm rải
  useEffect(() => {
    if (!open || !sound) return;
    if (DATA.music) {
      const song = new Audio(DATA.music);
      song.loop = true;
      song.volume = 0.4;
      song.play().catch(() => setSound(false));
      return () => song.pause();
    }
    const chords = [
      [262, 330, 392, 494],
      [220, 262, 330, 392],
      [175, 220, 262, 330],
      [196, 247, 294, 392],
    ];
    let bar = 0;
    const next = () => play(chords[bar++ % chords.length], 0.55, 1.8);
    const first = setTimeout(next, 1500); // đợi tiếng chuông mở thiệp
    const loop = setInterval(next, 2400);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
      audio.current?.close();
      audio.current = null;
    };
  }, [open, sound]);

  return { sound, setSound, play };
}
