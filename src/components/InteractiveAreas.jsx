import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEBUG_CLICK_AREA } from "../data/storyScene";

export default function InteractiveAreas({ options }) {
  const navigate = useNavigate();
  const [active, setActive] = useState(null);

  return options.map((opt, i) => (
    <div
      key={i}
      onMouseEnter={() => setActive(i)}
      onMouseLeave={() => setActive(null)}
      onClick={() => {
        setActive(i);
        setTimeout(() => navigate(`/${opt.next}`), 120);
      }}
      style={{
        position: "absolute",
        top: opt.area.top,
        left: opt.area.left,
        width: opt.area.width,
        height: opt.area.height,
        cursor: "pointer",

        background: active === i ? "rgba(255,255,255,0.18)" : "transparent",

        boxShadow: active === i ? "0 0 12px rgba(255,255,255,0.6)" : "none",

        border: DEBUG_CLICK_AREA ? "2px dashed red" : "none",
        transition: "all 0.15s ease",
        borderRadius: "6px",
      }}
    />
  ));
}
