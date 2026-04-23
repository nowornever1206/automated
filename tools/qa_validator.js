/**
 * qa_validator.js
 *
 * QA goals:
 * - Render key still frames for manual visual checks.
 * - Validate timeline integrity for production safety.
 * - Produce benchmark-oriented gates in qa_output/benchmark_report.json.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const PLAN_PATH = path.join(__dirname, '../src/AutoVideo/video_plan.json');
const QA_DIR = path.join(__dirname, '../qa_output');
const PROJECT_ROOT = path.join(__dirname, '..');
const FPS = 30;

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
}

function seededFrame(totalFrames, seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  const n = x - Math.floor(x);
  return Math.min(Math.max(0, Math.floor(n * totalFrames)), totalFrames - 1);
}

function normalizeScenes(plan) {
  const scenes = Array.isArray(plan.scenes) ? plan.scenes : [];
  return scenes
    .map((scene) => ({
      id: scene.id || 'scene',
      startFrame: Number.isFinite(scene.startFrame) ? Math.max(0, Math.round(scene.startFrame)) : 0,
      duration: Number.isFinite(scene.duration) ? Math.max(1, Math.round(scene.duration)) : null,
      endFrame: Number.isFinite(scene.endFrame) ? Math.round(scene.endFrame) : null,
    }))
    .map((scene) => {
      const duration = scene.duration || Math.max(1, (scene.endFrame || scene.startFrame + 150) - scene.startFrame);
      return {
        ...scene,
        duration,
        endFrame: scene.startFrame + duration,
      };
    })
    .sort((a, b) => a.startFrame - b.startFrame);
}

function validateTimeline(scenes, totalFrames) {
  const overlaps = [];
  const largeGaps = [];
  const progression = [];

  for (let i = 1; i < scenes.length; i += 1) {
    const prev = scenes[i - 1];
    const current = scenes[i];
    if (current.startFrame < prev.endFrame) {
      overlaps.push({ prev: prev.id, current: current.id, overlapFrames: prev.endFrame - current.startFrame });
    }
    const gap = current.startFrame - prev.endFrame;
    if (gap > FPS * 2) {
      largeGaps.push({ prev: prev.id, current: current.id, gapFrames: gap });
    }
    progression.push(current.startFrame - prev.startFrame);
  }

  const firstSceneStart = scenes[0]?.startFrame ?? 0;
  const hookWindowPass = firstSceneStart <= FPS * 3;
  const cadencePass = progression.every((delta) => delta <= FPS * 12);
  const coverageEnd = scenes.length ? scenes[scenes.length - 1].endFrame : 0;
  const coverageRatio = totalFrames > 0 ? coverageEnd / totalFrames : 0;

  return {
    overlaps,
    largeGaps,
    hookWindowPass,
    cadencePass,
    coverageRatio,
    coveragePass: coverageRatio >= 0.95,
    noOverlapPass: overlaps.length === 0,
  };
}

function collectFrames(plan, scenes) {
  const totalFrames = Number.isFinite(plan.totalFrames)
    ? Math.max(1, Math.round(plan.totalFrames))
    : Math.max(1, scenes[scenes.length - 1]?.endFrame || FPS * 30);

  const selected = new Map();
  const add = (frame, label) => {
    const f = Math.min(Math.max(0, Math.round(frame)), totalFrames - 1);
    const key = `${f}:${label}`;
    selected.set(key, { frame: f, label });
  };

  // Hook phase checks (0-3s).
  add(0, 'hook_f0');
  add(Math.floor(FPS * 1.5), 'hook_f45');
  add(Math.floor(FPS * 3) - 1, 'hook_f89');

  // Scene boundaries + midpoint.
  scenes.forEach((scene) => {
    add(scene.startFrame, `${scene.id}_start`);
    add(scene.startFrame + Math.floor(scene.duration / 2), `${scene.id}_mid`);
    add(scene.endFrame - 1, `${scene.id}_end`);
  });

  // Freeze-frame pass: deterministic random 10 frames.
  for (let i = 1; i <= 10; i += 1) {
    add(seededFrame(totalFrames, i), `freeze_${i}`);
  }

  return Array.from(selected.values()).sort((a, b) => a.frame - b.frame);
}

function renderStill(compositionId, frame, outputPath) {
  execSync(`npx remotion still ${compositionId} "${outputPath}" --frame=${frame} --overwrite`, {
    cwd: PROJECT_ROOT,
    stdio: 'pipe',
  });
}

function runQA() {
  if (!fs.existsSync(PLAN_PATH)) {
    console.error(`[ERR] Missing plan: ${PLAN_PATH}`);
    process.exit(1);
  }

  ensureDir(QA_DIR);
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, 'utf-8'));
  const compositionId = plan.compositionId || 'AutoVideo';
  const scenes = normalizeScenes(plan);
  const totalFrames = Number.isFinite(plan.totalFrames)
    ? Math.max(1, Math.round(plan.totalFrames))
    : Math.max(1, scenes[scenes.length - 1]?.endFrame || FPS * 30);

  const framesToCheck = collectFrames(plan, scenes);
  const timelineChecks = validateTimeline(scenes, totalFrames);

  const renderResults = [];
  for (const item of framesToCheck) {
    const fileName = `qa_${item.label}_${String(item.frame).padStart(5, '0')}.png`;
    const outputPath = path.join(QA_DIR, fileName);
    try {
      renderStill(compositionId, item.frame, outputPath);
      renderResults.push({ ...item, status: 'OK', filePath: outputPath });
      console.log(`[QA] OK frame=${item.frame} label=${item.label}`);
    } catch (error) {
      renderResults.push({
        ...item,
        status: 'FAILED',
        error: error.stderr?.toString() || error.message || String(error),
      });
      console.log(`[QA] FAILED frame=${item.frame} label=${item.label}`);
    }
  }

  const passed = renderResults.filter((result) => result.status === 'OK').length;
  const failed = renderResults.length - passed;
  const technicalPass = failed === 0;

  const qaReport = {
    timestamp: new Date().toISOString(),
    compositionId,
    totalChecks: renderResults.length,
    passed,
    failed,
    results: renderResults,
  };

  const benchmarkReport = {
    timestamp: new Date().toISOString(),
    compositionId,
    totalFrames,
    timelineChecks,
    renderChecks: {
      technicalPass,
      failedRenders: failed,
      passRatio: renderResults.length ? passed / renderResults.length : 0,
    },
    fatalRiskFlags: {
      potentialRenderFailure: !technicalPass,
      potentialTimelineOverlap: !timelineChecks.noOverlapPass,
      hookWindowRisk: !timelineChecks.hookWindowPass,
      escalationCadenceRisk: !timelineChecks.cadencePass,
      coverageRisk: !timelineChecks.coveragePass,
    },
  };

  fs.writeFileSync(path.join(QA_DIR, 'qa_report.json'), JSON.stringify(qaReport, null, 2), 'utf-8');
  fs.writeFileSync(path.join(QA_DIR, 'benchmark_report.json'), JSON.stringify(benchmarkReport, null, 2), 'utf-8');

  console.log(`[QA] qa_report.json written (${passed}/${renderResults.length} passes)`);
  console.log(`[QA] benchmark_report.json written`);

  if (!technicalPass || !timelineChecks.noOverlapPass) {
    console.log('[QA] REJECTED - technical/timeline gate failed');
    process.exit(1);
  }

  console.log('[QA] APPROVED - technical gate passed');
}

runQA();
