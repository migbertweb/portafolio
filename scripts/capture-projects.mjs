#!/usr/bin/env node
import { WebSocket } from 'ws';
import { spawn } from 'child_process';
import { mkdtemp, rm, readFile, writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';

async function main() {
  const chrome = '/home/migbert/.cache/chrome-for-testing/chrome/linux-158.0.8127.36/chrome-linux64/chrome';

  const userDataDir = await mkdtemp(join(tmpdir(), 'chrome-shot-'));
  const args = [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--window-size=1440,900',
    '--device-scale-factor=1',
  ];

  const proc = spawn(chrome, args, { stdio: ['ignore', 'pipe', 'pipe'] });
  
  let debuggingPort = null;
  
  // Parse port from stderr (Chrome prints it)
  proc.stderr.on('data', d => {
    const str = d.toString();
    console.error('[Chrome stderr]', str);
    const match = str.match(/ws:\/\/127\.0\.0\.1:(\d+)\/devtools\/browser/);
    if (match) debuggingPort = parseInt(match[1], 10);
  });

  // Wait for port
  for (let i = 0; i < 50; i++) {
    if (debuggingPort) break;
    await new Promise(r => setTimeout(r, 100));
  }

  if (!debuggingPort) {
    proc.kill('SIGTERM');
    await rm(userDataDir, { recursive: true, force: true });
    throw new Error('No debugging port found in stderr');
  }
  
  console.log('Debugging port:', debuggingPort);

  // Get WebSocket URL from /json/version
  let versionData, wsUrl;
  for (let i = 0; i < 20; i++) {
    try {
      const versionResp = await fetch(`http://localhost:${debuggingPort}/json/version`);
      versionData = await versionResp.json();
      wsUrl = versionData.webSocketDebuggerUrl;
      if (wsUrl) break;
    } catch (e) {
      await new Promise(r => setTimeout(r, 200));
    }
  }
  
  if (!wsUrl) {
    proc.kill('SIGTERM');
    await rm(userDataDir, { recursive: true, force: true });
    throw new Error('Could not get webSocketDebuggerUrl');
  }
  
  console.log('WebSocket URL:', wsUrl);

  const browserWs = new WebSocket(wsUrl);
  browserWs.on('message', d => console.log('[Browser WS recv]', d.toString()));
  await new Promise((resolve, reject) => {
    browserWs.on('open', resolve);
    browserWs.on('error', reject);
    setTimeout(() => reject(new Error('Timeout browser WS')), 10000);
  });

  let msgId = 1;
function send(ws, method, params = {}) {
    const id = msgId++;
    return new Promise((resolve, reject) => {
      const handler = (data) => {
        try {
          const msg = JSON.parse(data.toString());
          if (msg.id === id) {
            ws.removeListener('message', handler);
            if (msg.error) reject(new Error(msg.error.message));
            else resolve(msg.result);
          }
        } catch {}
      };
      ws.on('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => { ws.removeListener('message', handler); reject(new Error(`Timeout: ${method}`)); }, 15000);
    });
  }

  await send(browserWs, 'Target.createTarget', { url: 'http://localhost:4173/' });
  const targets = await send(browserWs, 'Target.getTargets');
  const pageTarget = targets.targetInfos.find(t => t.type === 'page' && t.url === 'http://localhost:4173/');
  const pageWs = new WebSocket(`ws://localhost:${debuggingPort}/devtools/page/${pageTarget.targetId}`);
  await new Promise((resolve, reject) => {
    pageWs.on('open', resolve);
    pageWs.on('error', reject);
    setTimeout(() => reject(new Error('Timeout page WS')), 10000);
  });

  await send(pageWs, 'Page.enable');
  await send(pageWs, 'Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  
  // Navigate and wait for load event
  const loadPromise = new Promise(resolve => {
    pageWs.on('message', function handler(data) {
      try {
        const msg = JSON.parse(data.toString());
        if (msg.method === 'Page.loadEventFired') {
          pageWs.removeListener('message', handler);
          resolve();
        }
      } catch {}
    });
  });
  
  await send(pageWs, 'Page.navigate', { url: 'http://localhost:4173/' });
  await Promise.race([loadPromise, new Promise((_, reject) => setTimeout(() => reject(new Error('Load timeout')), 15000))]);
  await new Promise(r => setTimeout(r, 1000));

  // Scroll to projects section
  await send(pageWs, 'Runtime.evaluate', {
    expression: `document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' })`,
    returnByValue: true
  });
  await new Promise(r => setTimeout(r, 500));

  // Capture screenshot
  const screenshot = await send(pageWs, 'Page.captureScreenshot', { format: 'png', fromSurface: true });
  const imgBuffer = Buffer.from(screenshot.data, 'base64');
  
  const outDir = '/mnt/datos/proyectos/portafolio/portfolio/docs/snapshots/2026-12-04-ux-review/thirdpass-qa';
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, 'qa-1440-light-projects.png'), imgBuffer);

  // Cleanup
  proc.kill('SIGTERM');
  await rm(userDataDir, { recursive: true, force: true });
  console.log('Screenshot saved to', join(outDir, 'qa-1440-light-projects.png'));
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});