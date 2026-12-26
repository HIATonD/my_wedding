import { useEffect, useRef, useState } from "react";
import { DATA, getCalendar, getCountdown } from "../models/weddingModel";
import { useSound } from "./useSound";

export function useWeddingController() {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState("");
  const [sparks, setSparks] = useState([]);
  const [zoom, setZoom] = useState(null);
  const [wish, setWish] = useState("");
  const [wishes, setWishes] = useState([]);
  const sparkId = useRef(0);
  const { sound, setSound, play } = useSound(open);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const openCard = () => {
    setOpen(true);
    window.scrollTo(0, 0);
    if (sound) play([523, 659, 784, 1047], 0.18, 1.2);
  };

  const addWish = (e) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setWishes([wish.trim(), ...wishes]);
    setWish("");
    if (sound) play([659, 988]);
  };

  const sendRsvp = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const tap = (e) => {
    if (!e.clientX && !e.clientY) return; // bấm bằng bàn phím
    const batch = Array.from({ length: 8 }, (_, i) => ({
      id: sparkId.current++,
      left: e.clientX,
      top: e.clientY,
      "--x": Math.cos((i * Math.PI) / 4) * 55 + "px",
      "--y": Math.sin((i * Math.PI) / 4) * 55 + "px",
    }));
    setSparks((all) => [...all, ...batch]);
    setTimeout(
      () => setSparks((all) => all.filter((p) => !batch.includes(p))),
      900,
    );
    if (sound && e.target.closest("button,a")) play([880], 0, 0.15);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DATA.bank.number);
      setCopied("Đã sao chép số tài khoản");
    } catch {
      setCopied("Không sao chép được, bạn hãy chép tay nhé");
    }
  };

  return {
    open,
    openCard,
    sound,
    setSound,
    sparks,
    tap,
    zoom,
    setZoom,
    name,
    setName,
    sent,
    sendRsvp,
    wish,
    setWish,
    wishes,
    addWish,
    copied,
    copy,
    calendar: getCalendar(),
    countdown: getCountdown(now),
  };
}
