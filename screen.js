import { execSync } from "child_process";

export function getPrimaryScreen() {
  const output = execSync(
    `powershell -NoProfile -Command `
    + `"Add-Type -AssemblyName System.Windows.Forms; `
    + `$s = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds; `
    + `$obj = [PSCustomObject]@{ `
    + `  x = $s.X; `
    + `  y = $s.Y; `
    + `  width = $s.Width; `
    + `  height = $s.Height `
    + `}; `
    + `$obj | ConvertTo-Json -Compress"`,
    { encoding: "utf-8" }
  );

  return JSON.parse(output);
}

// console.log(getPrimaryScreen());
