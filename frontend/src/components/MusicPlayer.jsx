import { useState, useRef } from "react";

function MusicPlayer() {
  const songs = [
    {
      name: "Relax Mode",
      file: "/music/relax.mp3",
      image: "/images/relax.jpg"
    },
    {
      name: "Focus Mode",
      file: "/music/focus.mp3",
      image: "/images/focus.jpg"
    },
    {
      name: "Lofi Mode",
      file: "/music/lofi.mp3",
      image: "/images/lofi.jpg"
    }  
  ];

  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const currentSong = songs[index];

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    const newIndex = (index + 1) % songs.length;
    setIndex(newIndex);
    setIsPlaying(false);
  };

  const prevSong = () => {
    const newIndex = (index - 1 + songs.length) % songs.length;
    setIndex(newIndex);
    setIsPlaying(false);
  };

  return (
    <div style={styles.player}>
      <img src={currentSong.image} alt="cover" style={styles.image} />

      <div style={{ flex: 1 }}>
        <p style={{ margin: 0, fontWeight: "bold" }}>
          {currentSong.name}
        </p>

        <div style={{ marginTop: "8px" }}>
          <button onClick={prevSong} style={styles.controlBtn}>⏮</button>
          <button onClick={togglePlay} style={styles.playBtn}>
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button onClick={nextSong} style={styles.controlBtn}>⏭</button>
        </div>
      </div>

      <audio ref={audioRef} src={currentSong.file} />
    </div>
  );
}

const styles = {
  player: {
    position: "fixed",
    bottom: "20px",
    left: "20px",
    background: "#111827",
    color: "white",
    padding: "15px 20px",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
    zIndex: 9999,
    width: "300px",
  },
  image: {
    width: "70px",
    height: "70px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  playBtn: {
    padding: "6px 10px",
    border: "none",
    borderRadius: "8px",
    background: "#3b82f6",
    color: "white",
    margin: "0 5px",
    cursor: "pointer",
  },
  controlBtn: {
    padding: "6px 8px",
    border: "none",
    borderRadius: "6px",
    background: "#374151",
    color: "white",
    cursor: "pointer",
  },
};

export default MusicPlayer;