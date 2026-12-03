import { Composition } from "remotion";
import { PerroSaltando, DURACION } from "./PerroSaltando";
import { MentirPecado, DURACION_MENTIR, FPS } from "./MentirPecado";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PerroSaltando" component={PerroSaltando} durationInFrames={DURACION} fps={30} width={1280} height={720} />
    <Composition id="MentirPecado" component={MentirPecado} durationInFrames={DURACION_MENTIR} fps={FPS} width={1080} height={1920} />
  </>
);
