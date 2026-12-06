const endpoint = 'https://tryhackme.com/api/v2/public-profile?username=bijoymathewg';
function number(value) { return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null; }
export default async function handler(req, res) {
 if (req.method !== 'GET') { res.setHeader('Allow','GET'); return res.status(405).json({error:'Method not allowed'}); }
 try {
  const response = await fetch(endpoint,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(8000)});
  if (!response.ok) throw new Error('Upstream unavailable');
  const json=await response.json();
  const d=json.data;
  if (!d || d.username?.toLowerCase() !== 'bijoymathewg') throw new Error('Invalid profile');
  const stats={rooms:number(d.completedRoomsNumber),rank:number(d.rank),percentile:number(d.topPercentage),points:number(d.totalPoints),badges:number(d.badgesNumber),level:number(d.level),streak:number(d.streak ?? d.currentStreak ?? d.streakDays),league:typeof d.leagueTier==='string'?d.leagueTier:null};
  if (!Object.values(stats).some(v=>typeof v==='number')) throw new Error('No public stats');
  res.setHeader('Cache-Control','public, max-age=60, s-maxage=900, stale-while-revalidate=3600');
  return res.status(200).json({stats,updatedAt:new Date().toISOString()});
 } catch {
  res.setHeader('Cache-Control','no-store');
  return res.status(503).json({error:'TryHackMe public statistics temporarily unavailable'});
 }
}
