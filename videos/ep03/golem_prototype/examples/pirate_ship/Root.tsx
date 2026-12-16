// Pirate ship example · the compositions Remotion can see. Same shot in four versions: afternoon, night, afternoon without captions, and afternoon with the skeleton drawn on top.
import React from "react";
import { Composition } from "remotion";
import { PirateShip } from "./PirateShip";
import { SpaceDrop } from "./SpaceDrop";
import { GolemField } from "./GolemField";
import { FRAMES, FPS, WIDTH, HEIGHT } from "./layout";

export const Root: React.FC = () => (
  <>
    <Composition id="PirateShip" component={PirateShip} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: false }} />
    <Composition id="PirateShipNight" component={PirateShip} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "night" as const, skeleton: false }} />
    {/* the same shot without captions, to scan the render with checkers/flaw_scan.py */}
    <Composition id="PirateShipNoCaptions" component={PirateShip} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: false, captions: false }} />
    {/* debug: the solved skeleton (joints and bones) over the characters, to check feet, knees and hands */}
    <Composition id="PirateShipSkeleton" component={PirateShip} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: true }} />
    <Composition id="SpaceDrop" component={SpaceDrop} durationInFrames={240} fps={30} width={1920} height={1080} />
    <Composition id="GolemField" component={GolemField} durationInFrames={180} fps={30} width={1920} height={1080} />
  </>
);
