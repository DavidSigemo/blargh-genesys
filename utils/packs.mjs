import fs from "node:fs";
import path from "node:path";
import { readdir, readFile, writeFile } from "node:fs/promises";
import logger from "fancy-log";
import * as YAML from "js-yaml";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { compilePack, extractPack } from "@foundryvtt/foundryvtt-cli";

/**
 * Folder where the compiled compendium packs should be located.
 */
const PACK_DEST = "packs";

/**
 * Folder where source YAML files should be located.
 */
const PACK_SRC = "packs/_source";

// eslint-disable-next-line
const argv = yargs(hideBin(process.argv))
  .command(packageCommand())
  .help()
  .alias("help", "h")
  .argv;

function packageCommand() {
  return {
    command: "package [action] [pack] [entry]",
    describe: "Manage packages",
    builder: (yargs) => {
      yargs.positional("action", {
        describe: "The action to perform.",
        type: "string",
        choices: ["unpack", "pack", "clean"],
      });
      yargs.positional("pack", {
        describe: "Name of the pack upon which to work.",
        type: "string",
      });
      yargs.positional("entry", {
        describe:
          "Name of any entry within a pack upon which to work. Only applicable to extract & clean commands.",
        type: "string",
      });
    },
    handler: async (argv) => {
      const { action, pack, entry } = argv;
      switch (action) {
        case "clean":
          return await cleanPacks(pack, entry);
        case "pack":
          return await compilePacks(pack);
        case "unpack":
          return await extractPacks(pack, entry);
      }
    },
  };
}

/**
 * Clean a pack entry, removing unnecessary metadata.
 */
function cleanPackEntry(data) {
  if (data.ownership) data.ownership = { default: 0 };

  // Remove source tracking
  delete data._stats?.compendiumSource;
  delete data.flags?.core?.sourceId;
  delete data.flags?.importSource;
  delete data.flags?.exportSource;
  if (data._stats?.lastModifiedBy)
    data._stats.lastModifiedBy = "genesysbuilder00";

  // Remove empty flag objects
  if (!data.flags) data.flags = {};
  Object.entries(data.flags).forEach(([key, contents]) => {
    if (Object.keys(contents).length === 0) delete data.flags[key];
  });

  // Clean nested entries
  if (data.effects)
    data.effects.forEach((i) => cleanPackEntry(i));
  if (data.items) data.items.forEach((i) => cleanPackEntry(i));
  if (data.pages)
    data.pages.forEach((i) => {
      cleanPackEntry(i);
      if (i.ownership) i.ownership = { default: -1 };
    });

  if (data.system?.description?.value)
    data.system.description.value = cleanString(data.system.description.value);
  if (data.label) data.label = cleanString(data.label);
  if (data.name) data.name = cleanString(data.name);
}

/**
 * Remove invisible whitespace and normalize quotes.
 */
function cleanString(str) {
  return str
    .replace(/⁠/gu, "")
    .replace(/['']/gu, "'")
    .replace(/[""]/gu, '"');
}

/**
 * Compile YAML source files into compendium packs.
 * @param {string} [packName] - Name of pack to compile. If none, compile all.
 */
async function compilePacks(packName) {
  const folders = fs
    .readdirSync(PACK_SRC, { withFileTypes: true })
    .filter(
      (file) =>
        file.isDirectory() && (!packName || packName === file.name)
    );

  for (const folder of folders) {
    const src = path.join(PACK_SRC, folder.name);
    const dest = path.join(PACK_DEST, folder.name);
    logger.info(`Compiling pack ${folder.name}`);
    await compilePack(src, dest, {
      recursive: true,
      log: true,
      transformEntry: cleanPackEntry,
      yaml: true,
    });
  }
}

/**
 * Extract compendium packs to YAML source files.
 * @param {string} [packName] - Name of pack to extract. If none, extract all.
 * @param {string} [entryName] - Name of specific entry to extract.
 */
async function extractPacks(packName, entryName) {
  entryName = entryName?.toLowerCase();

  const system = JSON.parse(
    fs.readFileSync("./system.json", { encoding: "utf8" })
  );
  const packs = system.packs.filter(
    (p) => !packName || p.name === packName
  );

  for (const packInfo of packs) {
    const dest = path.join(PACK_SRC, packInfo.name);
    logger.info(`Extracting pack ${packInfo.name}`);

    const folders = {};
    const containers = {};

    // First pass: collect folders and containers
    await extractPack(packInfo.path, dest, {
      log: false,
      transformEntry: (e) => {
        if (e._key.startsWith("!folders"))
          folders[e._id] = {
            name: slugify(e.name),
            folder: e.folder,
          };
        else if (e.type === "container")
          containers[e._id] = {
            name: slugify(e.name),
            container: e.system?.container,
            folder: e.folder,
          };
        return false;
      },
    });

    // Build paths for folders and containers
    const buildPath = (collection, entry, parentKey) => {
      let parent = collection[entry[parentKey]];
      entry.path = entry.name;
      while (parent) {
        entry.path = path.join(parent.name, entry.path);
        parent = collection[parent[parentKey]];
      }
    };

    Object.values(folders).forEach((f) => buildPath(folders, f, "folder"));
    Object.values(containers).forEach((c) => {
      buildPath(containers, c, "container");
      const folder = folders[c.folder];
      if (folder) c.path = path.join(folder.path, c.path);
    });

    // Second pass: extract entries
    await extractPack(packInfo.path, dest, {
      log: true,
      transformEntry: (entry) => {
        if (entryName && entryName !== entry.name.toLowerCase())
          return false;
        cleanPackEntry(entry);
      },
      transformName: (entry) => {
        if (entry._id in folders)
          return path.join(folders[entry._id].path, "_folder.yml");
        if (entry._id in containers)
          return path.join(containers[entry._id].path, "_container.yml");
        const outputName = slugify(entry.name);
        const parent =
          containers[entry.system?.container] ?? folders[entry.folder];
        return path.join(parent?.path ?? "", `${outputName}.yml`);
      },
      yaml: true,
    });
  }
}

/**
 * Clean YAML source files, removing unnecessary metadata.
 * @param {string} [packName] - Name of pack to clean. If none, clean all.
 * @param {string} [entryName] - Name of specific entry to clean.
 */
async function cleanPacks(packName, entryName) {
  entryName = entryName?.toLowerCase();
  const folders = fs
    .readdirSync(PACK_SRC, { withFileTypes: true })
    .filter(
      (file) =>
        file.isDirectory() && (!packName || packName === file.name)
    );

  async function* walkDir(directoryPath) {
    const directory = await readdir(directoryPath, {
      withFileTypes: true,
    });
    for (const entry of directory) {
      const entryPath = path.join(directoryPath, entry.name);
      if (entry.isDirectory()) yield* walkDir(entryPath);
      else if (path.extname(entry.name) === ".yml") yield entryPath;
    }
  }

  for (const folder of folders) {
    logger.info(`Cleaning pack ${folder.name}`);
    for await (const src of walkDir(path.join(PACK_SRC, folder.name))) {
      const data = YAML.load(
        await readFile(src, { encoding: "utf8" })
      );
      if (entryName && entryName !== data.name.toLowerCase())
        continue;
      if (!data._id || !data._key) {
        console.log(
          `Failed to clean \x1b[31m${src}\x1b[0m, must have _id and _key.`
        );
        continue;
      }
      cleanPackEntry(data);
      fs.rmSync(src, { force: true });
      writeFile(src, `${YAML.dump(data)}\n`, { mode: 0o664 });
    }
  }
}

/**
 * Convert a name to a slug format.
 */
function slugify(name) {
  return name
    .toLowerCase()
    .replace("'", "")
    .replace(/[^a-z0-9]+/gi, " ")
    .trim()
    .replace(/\s+|-{2,}/g, "-");
}
