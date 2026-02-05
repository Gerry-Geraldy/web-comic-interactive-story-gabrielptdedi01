import { useParams, useNavigate } from "react-router-dom";
import { storyScenes } from "../data/storyScene";
import StoryButton from "../components/StoryButton";
import InteractiveAreas from "../components/InteractiveAreas";

export default function StoryPage() {
  const { sceneId } = useParams();
  const navigate = useNavigate();

  const currentScene = sceneId || "start";
  const scene = storyScenes[currentScene];

  if (!scene) return <p>Scene tidak ditemukan</p>;

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", position: "relative" }}>
      <img
        src={scene.image}
        alt="story"
        style={{ width: "100%", borderRadius: "12px" }}
      />

      {scene.interactive && <InteractiveAreas options={scene.options} />}

      {!scene.interactive && (
        <div style={{ textAlign: "center", marginTop: 24 }}>
          {scene.options.length === 0 ? (
            <StoryButton
              label="Ulangi Cerita"
              onClick={() => navigate("/pilihanBudi")}
            />
          ) : (
            scene.options.map((opt, i) => (
              <StoryButton
                key={i}
                label={opt.label}
                onClick={() => navigate(`/${opt.next}`)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
