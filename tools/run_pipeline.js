const { execSync } = require('child_process');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT, 'final_product.mp4');

function step(name, command) {
  console.log(`\n${'='.repeat(68)}\n[RUN] ${name}\n${'='.repeat(68)}`);
  console.log(`> ${command}`);
  execSync(command, {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
  });
  console.log(`[OK] ${name}`);
}

function main() {
  console.log('Automated video pipeline started');

  try {
    step('Director agent plan generation', 'python tools/gemini_director.py');
    step('Audio generation', 'python tools/edge_audio_tool.py');
    step('Subtitle to frame sync', 'node tools/plan_processor.js');
    step('Code generation', 'node tools/code_generator.js');
    step('Composition registration', 'node tools/structure_agent.js');
    step('QA benchmark gate', 'node tools/qa_validator.js');
    step('Render final output', `npx remotion render AutoVideo "${OUTPUT_PATH}" --overwrite`);
  } catch (error) {
    console.error(`[ERR] Pipeline failed: ${error.message}`);
    process.exit(1);
  }

  console.log(`\nPipeline completed. Output: ${OUTPUT_PATH}`);
}

main();
