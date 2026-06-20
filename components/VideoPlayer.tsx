"use client";

import { useRef, useState } from "react";
import VideoControls from "./VideoControls";
import FilterSelector from "./FilterSelector";

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoURL, setVideoURL] = useState("");
  const [videoName, setVideoName] = useState("");
  const [filter, setFilter] = useState("none");
  const [volume, setVolume] = useState(1);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const handleUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);

    setVideoURL(url);
    setVideoName(file.name);
  };

  const play = async () => {
    try {
      await videoRef.current?.play();
    } catch (error) {
      console.error(error);
    }
  };

  const pause = () => {
    videoRef.current?.pause();
  };

  const stop = () => {
    if (!videoRef.current) return;

    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  const rewind = () => {
  if (!videoRef.current) return;

  videoRef.current.currentTime = Math.max(
    0,
    videoRef.current.currentTime - 15
  );
};

const forward = () => {
  if (!videoRef.current) return;

  videoRef.current.currentTime = Math.min(
    videoRef.current.duration,
    videoRef.current.currentTime + 15
  );
};

  const changeVolume = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = Number(e.target.value);

    setVolume(value);

    if (videoRef.current) {
      videoRef.current.volume = value;
    }
  };

  const getFilterStyle = () => {
    switch (filter) {
      case "grayscale":
        return "grayscale(100%)";

      case "red":
        return "sepia(100%) hue-rotate(-50deg) saturate(300%)";

      case "blue":
        return "hue-rotate(180deg)";

      case "green":
        return "hue-rotate(90deg)";

      case "black":
        return "brightness(0%)";

      default:
        return "none";
    }
  };

  return (
    <div className="w-full max-w-5xl bg-slate-800 rounded-2xl shadow-2xl p-8">

      <h1 className="text-4xl font-bold text-center mb-6">
        🎬 VideoFX
      </h1>

      <div className="bg-slate-700 p-4 rounded-xl mb-6">
        <input
          type="file"
          accept="video/*"
          onChange={handleUpload}
          className="w-full"
        />
      </div>

      {!videoURL && (
        <div className="text-center py-10">
          <p className="text-slate-300">
            Selecione um vídeo para começar.
          </p>
        </div>
      )}

      {videoURL && (
        <>
          <div className="flex justify-center mb-6">
           <video
  ref={videoRef}
  src={videoURL}
  controls
  preload="metadata"
  className="w-full max-w-2xl rounded-xl shadow-2xl border border-slate-600"
  style={{
    filter: getFilterStyle(),
  }}
  onTimeUpdate={() =>
    setCurrentTime(videoRef.current?.currentTime || 0)
  }
  onLoadedMetadata={() =>
    setDuration(videoRef.current?.duration || 0)
  }
/>
          </div>

          <div className="mb-6 text-center text-slate-300">
  Tempo: {Math.floor(currentTime)}s / {Math.floor(duration)}s
</div>

          <VideoControls
  play={play}
  pause={pause}
  stop={stop}
  rewind={rewind}
  forward={forward}
/>
          

          <div className="mt-6 bg-slate-700 p-4 rounded-xl">
            <label className="font-bold block mb-2">
              🔊 Volume
            </label>

            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={changeVolume}
              className="w-full"
            />
          </div>

          <div className="mt-6 bg-slate-700 p-4 rounded-xl">
            <FilterSelector
              filter={filter}
              setFilter={setFilter}
            />
          </div>

          <div className="mt-6 bg-slate-700 p-4 rounded-xl">
            <h3 className="font-bold mb-2">
              📄 Arquivo carregado
            </h3>

            <p>{videoName}</p>
          </div>
        </>
      )}
    </div>
  );
}