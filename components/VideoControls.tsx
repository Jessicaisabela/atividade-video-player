type Props = {
  play: () => void;
  pause: () => void;
  stop: () => void;
  rewind: () => void;
  forward: () => void;
};

export default function VideoControls({
  play,
  pause,
  stop,
  rewind,
  forward,
}: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <button
        onClick={rewind}
        className="bg-blue-700 hover:bg-blue-800 px-6 py-3 rounded-xl font-bold"
      >
        ⏪ -15s
      </button>

      <button
        onClick={play}
        className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-bold"
      >
        ▶ Play
      </button>

      <button
        onClick={pause}
        className="bg-yellow-500 hover:bg-yellow-600 px-6 py-3 rounded-xl font-bold"
      >
        ⏸ Pause
      </button>

      <button
        onClick={stop}
        className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-bold"
      >
        ⏹ Stop
      </button>

      <button
        onClick={forward}
        className="bg-purple-700 hover:bg-purple-800 px-6 py-3 rounded-xl font-bold"
      >
        ⏩ +15s
      </button>
    </div>
  );
}