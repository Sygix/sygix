import { Measurements } from "./measurements";
import { Palette } from "./palette";
import { Typography } from "./typography";

export function ThemeSamples() {
  return (
    <div className="px-gutter">
      <div className="mx-auto max-w-content">
        <Palette />
        <Typography />
        <Measurements />
      </div>
    </div>
  );
}
