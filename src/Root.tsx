import React from "react";
import { Composition } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/angers/Bridge";

// AngersShort: the original vertical short (unchanged).
// BannerStill: same scene/cast/world, re-framed LANDSCAPE 2560x1440 for the YouTube channel banner.
//   The canvas + camera aspect now follow the composition size, so this is a true 16:9 render.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="AngersShort"
      component={BridgeShort}
      durationInFrames={BRIDGE_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="BannerStill"
      component={BridgeShort}
      durationInFrames={BRIDGE_FRAMES}
      fps={30}
      width={2560}
      height={1440}
    />
  </>
);
