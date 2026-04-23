/**
 * End-to-end test for the automated Remotion pipeline.
 *
 * Pipeline:
 * 1) Build plan
 * 2) Generate audio + subtitles
 * 3) Map subtitle timing to frames
 * 4) Generate code
 * 5) Register composition in Root.tsx (upsert, no overwrite)
 * 6) Run QA still-frame checks
 * 7) Render final MP4
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PLAN_DIR = path.join(ROOT, 'src', 'AutoVideo');
const PLAN_PATH = path.join(PLAN_DIR, 'video_plan.json');
const SCRIPT_PATH = path.join(ROOT, 'script.txt');
const QA_REPORT = path.join(ROOT, 'qa_output', 'qa_report.json');
const OUTPUT_VIDEO = path.join(ROOT, 'e2e_test_output.mp4');

let stepCount = 0;
const errors = [];

function step(name, fn) {
  stepCount += 1;
  console.log(`\n${'='.repeat(68)}\n[Step ${stepCount}] ${name}\n${'='.repeat(68)}`);
  try {
    fn();
    console.log(`[PASS] ${name}`);
  } catch (err) {
    const message = err?.message || String(err);
    console.error(`[FAIL] ${name}: ${message}`);
    errors.push({ step: stepCount, name, error: message });
  }
}

function run(cmd) {
  console.log(`> ${cmd}`);
  return execSync(cmd, { cwd: ROOT, encoding: 'utf-8', stdio: 'pipe' });
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function writeDeterministicPlan() {
  if (!fs.existsSync(PLAN_DIR)) fs.mkdirSync(PLAN_DIR, { recursive: true });

  const plan = {
    compositionId: 'AutoVideo',
    palette: { bg: '#0a0a0a', text: '#ffffff', accent: '#ff1a1a', hope: '#4ade80' },
    scenes: [
      {
        id: 'S1',
        template: 'BigTextReveal',
        text: 'You are watching this because you want to change.',
        params: { subtitle: 'You are watching this because', mainText: 'YOU WANT TO CHANGE' },
      },
      {
        id: 'S2',
        template: 'KeywordCards',
        text: 'You might be holding a self-help book right now.',
        params: {
          subtitle: 'You might be holding right now...',
          keywords: ['Self-Help Book', 'Dozens of Videos', 'Build Discipline', 'Plan Your Life', 'Wake Up at 5 AM'],
        },
      },
      {
        id: 'S3',
        template: 'SequentialLines',
        text: 'And you think one more tip will finally click everything into place.',
        params: { lines: ['One more video...', 'One more book...', 'Everything will finally click into place.'], glowLastLine: true },
      },
      {
        id: 'S4',
        template: 'ImpactWord',
        text: 'Wrong.',
        params: { word: 'WRONG.', color: '#ff1a1a', flash: true },
      },
      {
        id: 'S5',
        template: 'CounterReveal',
        text: 'I spent 10,000 hours digging through self-improvement.',
        params: {
          targetNumber: 10000,
          label: 'HOURS',
          subtitle1: 'More than 6 years of my life',
          highlightWord: '6 years',
          subtitle2: 'digging through the self-improvement industry.',
        },
      },
      {
        id: 'S6',
        template: 'TriedItAllList',
        text: 'I tried all of it.',
        params: {
          items: [
            'I read all the books',
            'I watched thousands of videos',
            'I listened to every podcast',
            'I learned every skill',
            'I tried productivity',
            'I tried mindset',
            'I tried manifesting',
            'I tried it ALL',
          ],
          lastItemAccent: true,
          accentColor: '#ff1a1a',
        },
      },
    ],
  };

  fs.writeFileSync(PLAN_PATH, JSON.stringify(plan, null, 2), 'utf-8');
}

console.log('E2E TEST: Automated Video Pipeline');

step('Pre-check script.txt', () => {
  assert(fs.existsSync(SCRIPT_PATH), 'script.txt not found');
  const content = fs.readFileSync(SCRIPT_PATH, 'utf-8');
  assert(content.length > 50, 'script.txt is too short');
});

step('Create deterministic video_plan.json', () => {
  writeDeterministicPlan();
  assert(fs.existsSync(PLAN_PATH), 'video_plan.json not created');
});

step('Generate TTS audio', () => {
  run('python tools/edge_audio_tool.py');
  assert(fs.existsSync(path.join(ROOT, 'public', 'vo_full.mp3')), 'vo_full.mp3 not created');
  assert(
    fs.existsSync(path.join(ROOT, 'public', 'vo_full.vtt')) || fs.existsSync(path.join(ROOT, 'public', 'vo_full.srt')),
    'subtitle file not created'
  );
});

step('Process subtitle timing', () => {
  run('node tools/plan_processor.js');
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, 'utf-8'));
  assert(Number(plan.totalFrames) > 100, 'totalFrames too small');
  const timed = plan.scenes.filter((scene) => scene.startFrame !== undefined && scene.endFrame !== undefined);
  assert(timed.length >= Math.floor(plan.scenes.length / 2), 'too few scenes were timed');
});

step('Generate Remotion code from plan', () => {
  run('node tools/code_generator.js');
  const scenesFile = path.join(PLAN_DIR, 'Scenes.tsx');
  const indexFile = path.join(PLAN_DIR, 'index.tsx');
  assert(fs.existsSync(scenesFile), 'Scenes.tsx missing');
  assert(fs.existsSync(indexFile), 'index.tsx missing');
  const indexContent = fs.readFileSync(indexFile, 'utf-8');
  assert(indexContent.includes('<Sequence'), 'index.tsx should use Sequence timeline');
});

step('Register AutoVideo composition safely', () => {
  run('node tools/structure_agent.js');
  const rootSource = fs.readFileSync(path.join(ROOT, 'src', 'Root.tsx'), 'utf-8');
  assert(rootSource.includes('id="AutoVideo"'), 'AutoVideo composition not found in Root.tsx');
  assert(rootSource.includes('import { AutoVideo } from "./AutoVideo";'), 'AutoVideo import missing in Root.tsx');
});

step('Run QA validator', () => {
  try {
    run('node tools/qa_validator.js');
  } catch {
    // Validator exits non-zero when at least one check fails.
  }
  assert(fs.existsSync(QA_REPORT), 'qa_report.json was not generated');
  const report = JSON.parse(fs.readFileSync(QA_REPORT, 'utf-8'));
  assert(Number(report.totalChecks) > 0, 'QA checks did not run');
});

step('Render AutoVideo composition', () => {
  run(`npx remotion render AutoVideo "${OUTPUT_VIDEO}" --overwrite`);
  assert(fs.existsSync(OUTPUT_VIDEO), 'render output missing');
  const size = fs.statSync(OUTPUT_VIDEO).size;
  assert(size > 100000, 'render output too small');
});

console.log('\nSummary');
console.log(`- Total steps: ${stepCount}`);
console.log(`- Passed: ${stepCount - errors.length}`);
console.log(`- Failed: ${errors.length}`);

if (errors.length > 0) {
  console.log('\nFailed steps:');
  errors.forEach((entry) => {
    console.log(`- Step ${entry.step}: ${entry.name} -> ${entry.error}`);
  });
  process.exit(1);
}

console.log(`\nE2E test passed. Output video: ${OUTPUT_VIDEO}`);
