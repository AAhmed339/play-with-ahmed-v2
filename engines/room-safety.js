export const ROOM_TTL=86400000, STALE_TTL=3600000;
export function mayCleanRoom(meta,heartbeat,now,uid) {
 return !!meta && meta.host===uid && Number.isFinite(meta.createdAt) &&
  now>=meta.createdAt+ROOM_TTL &&
  (heartbeat==null || (Number.isFinite(heartbeat)&&now>heartbeat+STALE_TTL));
}
// The elapsed time is locally captured for responsiveness. A server-received
// start/stop envelope rejects impossible future durations, not all client cheats.
export function timingError(previous,body,receivedAt) {
 if(!['stop','hostStop'].includes(body.action))return null;
 const elapsed=Number(body.elapsed);
 if(!Number.isFinite(elapsed)||elapsed<0||elapsed>86400000)return 'وقت غير صالح';
 if(previous?.turn===body.turn && previous.round===body.round &&
    elapsed>Math.max(0,receivedAt-previous.at)+2500)
  return 'تعذر اعتماد الوقت بسبب اختلاف التوقيت أو انقطاع الاتصال. اطلب جولة جديدة من القائد.';
 return null;
}
