import { Composition } from "remotion";
import { PerroSaltando, DURACION } from "./PerroSaltando";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PerroSaltando"
    component={PerroSaltando}
    durationInFrames={DURACION}
    fps={30}
    width={1280}
    height={720}
  />
);
