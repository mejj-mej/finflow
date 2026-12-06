import {passwordRequirementText} from './password.js';
// Pure sign-up/auth helpers so the AuthScreen behaviour can be unit tested without Supabase.
export const RESEND_COOLDOWN_SECONDS=60;
const rateLimitCodes=['over_email_send_rate_limit','over_request_rate_limit'];
// With email confirmation on, signUp returns no session: the user must confirm first.
// With it off, Supabase returns a session and onAuthStateChange signs the user in.
export function signUpOutcome(data){return data?.session?'signed-in':'check-email';}
export function isRateLimited(error){return Boolean(error)&&(error.status===429||rateLimitCodes.includes(error.code));}
export function authErrorMessage(error){
 if(!error)return '';
 if(error.code==='weak_password')return passwordRequirementText;
 if(isRateLimited(error))return 'Too many attempts. Please wait a few minutes before trying again.';
 return error.message||'Something went wrong. Please try again.';
}
export function secondsUntil(availableAt,now){return Math.max(0,Math.ceil((Number(availableAt)-Number(now))/1000));}
