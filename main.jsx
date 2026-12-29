import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Volume2, VolumeX, RotateCcw, ImagePlus } from 'lucide-react';
import './style.css';

const messages = [
  'AND THERE HE IS...',
  'THE MOST PERFECT MAN IN THE WORLD.',
  'YOU HAVE JUST WITNESSED HIM.',
  "CONGRATULATIONS. YOU'VE SEEN PERFECTION. 😂",
  'HAPPY BIRTHDAY TO YOU! ❤️🎂'
];

function App() {
  const [scene, setScene] = useState(0);
  const [count, setCount] = useState(10);
  const [muted, setMuted] = useState(true);
  const [photo, setPhoto] = useState('/your-photo.jpg');
  const [messageIndex, setMessageIndex] = useState(-1);
  const [soundReady, setSoundReady] = useState(false);
  const audioRef = useRef(null);
  const fileRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => { clearInterval(timerRef.current); clearInterval(audioRef.current); };
  }, []);

  const startCountdown = () => {
    setScene(3);
    setCount(10);
    let n = 10;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      n -= 1;
      if (n <= 0) {
        clearInterval(timerRef.current);
        setCount(0);
        setTimeout(() => { setScene(4); setMessageIndex(0); }, 750);
      } else setCount(n);
    }, 1000);
  };

  useEffect(() => {
    if (scene !== 4 || messageIndex < 0) return;
    if (messageIndex >= messages.length - 1) return;
    const t = setTimeout(() => setMessageIndex(i => i + 1), 1900);
    return () => clearTimeout(t);
  }, [scene, messageIndex]);

  const replay = () => {
    clearInterval(timerRef.current);
    setScene(0); setCount(10); setMessageIndex(-1);
  };

  const uploadPhoto = (e) => {
    const f = e.target.files?.[0];
    if (f && f.type.startsWith('image/')) {
      const url = URL.createObjectURL(f);
      setPhoto(url);
    }
  };

  // Tiny synthesized suspense tone; starts only after a visitor explicitly enables sound.
  const toggleSound = () => {
    if (muted) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = new Ctx();
        const play = () => {
          const osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.type = 'sine'; osc.frequency.value = 110;
          gain.gain.setValueAtTime(0.0001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(); osc.stop(ctx.currentTime + 0.6);
        };
        const id = setInterval(play, 1000);
        audioRef.current = id;
        setSoundReady(true);
      } catch {}
      setMuted(false);
    } else {
      clearInterval(audioRef.current); setMuted(true);
    }
  };

  return <main className={`app scene-${scene}`}>
    <div className="ambient" aria-hidden="true">
      {Array.from({length: 42}, (_, i) => <i key={i} style={{
        '--x': `${(i * 37) % 100}%`, '--delay': `${(i % 9) * -1.7}s`,
        '--duration': `${8 + (i % 7) * 2}s`, '--size': `${2 + (i % 3)}px`
      }} />)}
    </div>
    <div className="top-controls">
      <button className="sound" onClick={toggleSound} aria-label={muted ? 'Enable sound' : 'Mute sound'}>
        {muted ? <VolumeX size={17}/> : <Volume2 size={17}/>} <span>{muted ? 'SOUND OFF' : 'SOUND ON'}</span>
      </button>
    </div>

    {scene === 0 && <section className="screen welcome">
      <div className="eyebrow">A LITTLE SOMETHING, JUST FOR YOU</div>
      <div className="ornament">✧</div>
      <h1>Someone has prepared<br/><em>something special</em> for you...</h1>
      <p className="sub">A moment. A little magic. A birthday surprise.</p>
      <button className="gold-btn" onClick={() => setScene(1)}>OPEN YOUR GIFT <span>✧</span></button>
      <div className="footnote">MADE WITH A LITTLE TOO MUCH DRAMA</div>
    </section>}

    {scene === 1 && <section className="screen reveal-intro">
      <div className="burst" aria-hidden="true">✧</div>
      <div className="eyebrow">TODAY IS ALL ABOUT YOU</div>
      <h1 className="birthday">HAPPY BIRTHDAY<br/><em>TO YOU!</em> 🎂</h1>
      <p className="sub">Your most precious gift is waiting...</p>
      <button className="gold-btn" onClick={() => setScene(2)}>ARE YOU READY FOR THIS? <span>→</span></button>
    </section>}

    {scene === 2 && <section className="screen ready">
      <div className="eyebrow">TAKE A DEEP BREATH</div>
      <div className="thin-line"/>
      <h2>THE MOMENT<br/>YOU'VE BEEN<br/><em>WAITING FOR.</em></h2>
      <p className="sub">No turning back now.</p>
      <button className="gold-btn" onClick={startCountdown}>LET THE MAGIC BEGIN <span>✦</span></button>
    </section>}

    {scene === 3 && <section className="screen countdown">
      <div className="eyebrow">PREPARE YOURSELF</div>
      <div key={count} className="number">{count === 0 ? '✦' : count}</div>
      <p className="sub">Something extraordinary is about to happen...</p>
      <div className="progress"><span style={{width: `${(10-count)*10}%`}}/></div>
    </section>}

    {scene === 4 && <section className="screen finale">
      <div className="confetti" aria-hidden="true">{Array.from({length: 70}, (_,i)=><b key={i} style={{'--i':i, '--left':`${(i*43)%100}%`}}/>)}</div>
      <div className="eyebrow">A MASTERPIECE HAS ARRIVED</div>
      <div className="portrait-wrap">
        <div className="portrait-glow"/>
        <img className="portrait" src={photo} alt="The birthday surprise: the most perfect man in the world"/>
        <div className="portrait-caption">A RARE SIGHTING ✦</div>
      </div>
      <div className="message" key={messageIndex}>{messages[Math.max(0,messageIndex)]}</div>
      {messageIndex === messages.length - 1 && <div className="final-actions">
        <button className="gold-btn replay" onClick={replay}><RotateCcw size={16}/> EXPERIENCE IT AGAIN</button>
        <button className="upload-btn" onClick={() => fileRef.current?.click()}><ImagePlus size={15}/> CHANGE PHOTO</button>
      </div>}
      <input ref={fileRef} type="file" accept="image/*" onChange={uploadPhoto} hidden/>
    </section>}
    <div className="bottom-mark">✦ &nbsp; THE GOLDEN MOMENT &nbsp; ✦</div>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
