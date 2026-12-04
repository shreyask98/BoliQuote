import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({mode})=>{
  const env=loadEnv(mode,process.cwd(),'VITE_');
  for(const value of Object.values(env)) {
    let role;try{role=JSON.parse(Buffer.from(value.split('.')[1]||'','base64url').toString()).role;}catch{}
    if(value.startsWith('sb_secret_')||role==='service_role')throw new Error('Server secrets must not be configured in VITE variables. Remove the secret before building.');
  }
  return {plugins:[react()],base:env.VITE_APP_BASE||'/'};
});
