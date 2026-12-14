import { getInput, setOutput } from "@actions/core";

/** @type {{ name: string; oldFile: string; newFile: string }[]} */
const updatedMods = JSON.parse(getInput("updated-mods", { required: true }));
const loaderInput = getInput("loader-update");
/** @type {{ name: string; version: string } | undefined} */
const updatedLoader = loaderInput ? JSON.parse(loaderInput) : undefined;

/** @type {string[]} */
const changelogContent = ["### Updated", ""];
/** @type {string[]} */
const prContent = [];

if (updatedLoader) {
  changelogContent.push(
    `- Updated ${updatedLoader.name} to ${updatedLoader.version}`,
  );
  prContent.push(
    "### Loader",
    "",
    `Updated ${updatedLoader.name} to ${updatedLoader.version}`,
    "",
  );
}
if (updatedMods.length > 0) {
  changelogContent.push(`- Updated ${updatedMods.length} mods`);
  prContent.push("### Mods", "", `Updated ${updatedMods.length} mods`, "");

  for (const mod of updatedMods) {
    const modMarkdown = mod.name.replaceAll("[", "\\[");

    changelogContent.push(`  - ${modMarkdown}`);
    prContent.push(`- ${modMarkdown}`);
  }

  prContent.push("");
}

changelogContent.push("");

setOutput("changelog-body", changelogContent.join("\n"));
setOutput("pr-body", prContent.join("\n"));
