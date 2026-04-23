const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PLAN_PATH = path.join(ROOT, 'src', 'AutoVideo', 'video_plan.json');
const ROOT_TSX_PATH = path.join(ROOT, 'src', 'Root.tsx');

const AUTO_VIDEO_IMPORT = 'import { AutoVideo } from "./AutoVideo";';

function readPlan() {
  if (!fs.existsSync(PLAN_PATH)) {
    throw new Error(`video_plan.json not found at ${PLAN_PATH}`);
  }
  return JSON.parse(fs.readFileSync(PLAN_PATH, 'utf-8'));
}

function makeCompositionBlock(totalFrames) {
  return `      <Composition
        id="AutoVideo"
        component={AutoVideo}
        durationInFrames={${totalFrames}}
        fps={30}
        width={1920}
        height={1080}
      />`;
}

function upsertAutoVideoImport(source) {
  if (source.includes(AUTO_VIDEO_IMPORT)) return source;
  const remotionImportPattern = /import\s+\{\s*Composition\s*\}\s+from\s+"remotion";/;
  if (!remotionImportPattern.test(source)) {
    throw new Error('Could not find remotion Composition import in Root.tsx');
  }
  return source.replace(remotionImportPattern, (match) => `${match}\n${AUTO_VIDEO_IMPORT}`);
}

function upsertAutoVideoComposition(source, totalFrames) {
  const compositionPattern = /\n\s*<Composition\s+id="AutoVideo"[\s\S]*?\/>/m;
  const nextBlock = makeCompositionBlock(totalFrames);

  if (compositionPattern.test(source)) {
    return source.replace(compositionPattern, `\n${nextBlock}`);
  }

  const fragmentClose = source.lastIndexOf('</>');
  if (fragmentClose === -1) {
    throw new Error('Could not find fragment closing tag </> in Root.tsx');
  }

  const beforeFragment = source.slice(0, fragmentClose).replace(/\s*$/, '\n');
  return `${beforeFragment}${nextBlock}\n${source.slice(fragmentClose)}`;
}

function run() {
  try {
    console.log('[StructureAgent] Registering AutoVideo composition in Root.tsx');

    if (!fs.existsSync(ROOT_TSX_PATH)) {
      throw new Error(`Root.tsx not found at ${ROOT_TSX_PATH}`);
    }

    const plan = readPlan();
    const totalFrames = Number.isFinite(plan.totalFrames) ? Math.max(1, Math.round(plan.totalFrames)) : 900;

    let rootSource = fs.readFileSync(ROOT_TSX_PATH, 'utf-8');
    rootSource = upsertAutoVideoImport(rootSource);
    rootSource = upsertAutoVideoComposition(rootSource, totalFrames);

    fs.writeFileSync(ROOT_TSX_PATH, rootSource, 'utf-8');
    console.log(`[StructureAgent] AutoVideo is now registered with ${totalFrames} frames`);
  } catch (error) {
    console.error(`[StructureAgent][ERR] ${error.message}`);
    process.exit(1);
  }
}

run();
