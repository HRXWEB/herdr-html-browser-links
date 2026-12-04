import { exec, notify, run } from "herdr";

export async function handleLink({ link, source }) {
  if (link.kind !== "file" || !link.path || source.machine || !source.pane) return "pass";

  const file = await exec("test", ["-f", link.path], { timeout: 3000 });
  if (file.code !== 0) return "pass";

  const browser = await exec("sh", ["-c", "command -v terminal-browser"], { timeout: 3000 });
  const executable = browser.stdout.trim();
  if (browser.code !== 0 || !executable) {
    notify({ title: "Terminal Browser is unavailable", body: "Install terminal-browser and make it available on Herdr's PATH.", level: "error" });
    return "handled";
  }

  run("pane.split", { pane: source.pane, direction: "right", argv: [executable, "open", "--no-merge", link.path] });
  return "handled";
}
