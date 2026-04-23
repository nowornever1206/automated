/**
 * ROOT.TSX - Locked entrypoint
 * Register compositions only. Keep logic outside this file.
 */
import "./index.css";
import { Composition } from "remotion";
import { AutoVideo } from "./AutoVideo";
import { IconDemo } from "./IconDemo";
import { TheHook } from "./TheHook";
import { Part1Redefine } from "./Part1Redefine";
import { ComponentLibrary } from "./ComponentLibrary";
import { LineTemplate } from "./LineTemplate";
import { Part2Priorities } from "./Part2Priorities";
import { AtomShowcase } from "./AtomShowcase";
import { FullScript } from "./FullScript";
import { ThePromise } from "./ThePromise";
import { ReAttract } from "./ReAttract";
import { TheHookFull } from "./TheHookFull";
import { StudyHook } from "./StudyHook";
import { UltimateStudy } from "./UltimateStudy";
import { FlaticonPromo, FLATICON_DURATION } from "./FlaticonPromo";
import { GlyphosateEdit } from "./GlyphosateEdit";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GlyphosateEdit"
        component={GlyphosateEdit}
        durationInFrames={1410}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="FlaticonPromo"
        component={FlaticonPromo}
        durationInFrames={FLATICON_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="UltimateStudy"
        component={UltimateStudy}
        durationInFrames={4500}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="StudyHook"
        component={StudyHook}
        durationInFrames={2670}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TheHookFull"
        component={TheHookFull}
        durationInFrames={2460}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ReAttract"
        component={ReAttract}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThePromise"
        component={ThePromise}
        durationInFrames={1350}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="FullScript"
        component={FullScript}
        durationInFrames={4140}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AtomShowcase"
        component={AtomShowcase}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="IconDemo"
        component={IconDemo}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TheHook"
        component={TheHook}
        durationInFrames={960}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Part1Redefine"
        component={Part1Redefine}
        durationInFrames={1830}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ComponentLibrary"
        component={ComponentLibrary}
        durationInFrames={1410}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LineTemplate"
        component={LineTemplate}
        durationInFrames={1200}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Part2Priorities"
        component={Part2Priorities}
        durationInFrames={2190}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AutoVideo"
        component={AutoVideo}
        durationInFrames={2143}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
