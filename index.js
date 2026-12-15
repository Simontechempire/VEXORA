// Root entry point for Render services configured to run "node index.js".
// The actual API implementation remains in apps/api/src/server.js.
import('./apps/api/src/server.js').catch((error) => {
  console.error('Failed to start the VEXORA API:', error);
  process.exitCode = 1;
});
