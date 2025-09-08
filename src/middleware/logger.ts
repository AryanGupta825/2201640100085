type Stack = 'frontend' | 'backend';
type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
type Package =
  | 'api'
  | 'component'
  | 'hook'
  | 'page'
  | 'state'
  | 'style'
  | 'auth'
  | 'config'
  | 'middleware'
  | 'utils';

interface LogPayload {
  stack: Stack;
  level: Level;
  package: Package;
  message: string;
}

export async function logEvent(
  stack: Stack,
  level: Level,
  pkg: Package,
  message: string,
  token: string,
): Promise<void> {
  const payload: LogPayload = { stack, level, package: pkg, message };
  try {
    const response = await fetch('http://20.244.56.144/evaluation-service/logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
    if (!response.ok) console.error('Logging failed:', await response.text());
  } catch (e) {
    console.error('Log exception:', e);
  }
}
