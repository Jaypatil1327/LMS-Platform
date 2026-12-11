import { useEffect, useRef } from "react";
import ReactPlayer from "react-player";

function VideoPlayer({
  width = "100%",
  height = "100%",
  url,
  onProgressUpdate,
  progressData,
}) {
  const completedRef = useRef(false);

  useEffect(() => {
    completedRef.current = false;
  }, [url]);

  function markCompleted() {
    if (!completedRef.current && typeof onProgressUpdate === "function") {
      completedRef.current = true;
      onProgressUpdate({
        ...progressData,
        progressValue: 1,
      });
    }
  }

  function handleProgress(state) {
    if (state.played === 1) {
      markCompleted();
    }
  }

  return (
    <div
      className="relative bg-gray-900 rounded-lg overflow-hidden shadow-lg"
      style={{ width, height }}
    >
      <ReactPlayer
        width="100%"
        height="100%"
        url={url}
        controls
        onProgress={handleProgress}
        onEnded={markCompleted}
      />
    </div>
  );
}

export default VideoPlayer;
