"""Run only against a disposable local Firebase database emulator (never production)."""
import subprocess,time,json,urllib.request,urllib.error,base64,os
from pathlib import Path
jar=os.environ.get('FIREBASE_DATABASE_EMULATOR_JAR','/tmp/ahmed-database-emulator.jar')
proc=subprocess.Popen(['java','-jar',jar,'--host','127.0.0.1','--port','9000'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
base='http://127.0.0.1:9000/'
def req(path,method='GET',data=None,uid='owner'):
 headers={'Content-Type':'application/json'};query=''
 if uid=='owner':headers['Authorization']='Bearer owner'
 elif uid:
  enc=lambda x:base64.urlsafe_b64encode(json.dumps(x).encode()).decode().rstrip('=')
  token=enc({'alg':'none','typ':'JWT'})+'.'+enc({'sub':uid,'user_id':uid,'aud':'demo-ahmed-audit','iss':'https://securetoken.google.com/demo-ahmed-audit','iat':int(time.time()),'exp':int(time.time())+3600,'firebase':{'sign_in_provider':'anonymous'}})+'.'
  query='&auth='+token
 r=urllib.request.Request(base+path+'.json?ns=demo-ahmed-audit'+query,data=None if data is None else json.dumps(data).encode(),method=method,headers=headers)
 try:
  with urllib.request.urlopen(r,timeout=10)as x:return x.status,json.load(x)
 except urllib.error.HTTPError as e:return e.code,e.read().decode()
try:
 for line in proc.stdout:
  if 'Listening at' in line:break
 for attempt in range(30):
  try:
   req('ready');break
  except urllib.error.URLError:time.sleep(.1)
 assert req('.settings/rules','PUT',json.loads(Path('firebase.rules.json').read_text()))[0]==200
 now=int(time.time()*1000)
 results=[]
 def check(name,actual,expected):
  assert actual==expected,(name,actual,expected);results.append(name);print('PASS',name)
 for name,age,beat,uid,expected in [
  ('active old room protected',90000000,now,'leader',401),
  ('young abandoned room protected',10000,now-4000000,'leader',401),
  ('other owner cannot clean',90000000,now-4000000,'player',401),
  ('unauthenticated cannot clean',90000000,now-4000000,None,401),
  ('expired stale owner can clean',90000000,now-4000000,'leader',200),
  ('expired no heartbeat owner can clean',90000000,None,'leader',200)]:
  req('v2rooms/123456','PUT',{'meta':{'host':'leader','kind':'time','createdAt':now-age},'heartbeat':beat,'private':{'secret':'secret'}})
  check(name,req('v2rooms/123456','DELETE',uid=uid)[0],expected)
 req('v2rooms/123456','PUT',{'meta':{'host':'leader','kind':'time','createdAt':now-90000000},'heartbeat':now-4000000})
 check('fresh heartbeat protects cleanup race',req('v2rooms/123456/heartbeat','PUT',{'.sv':'timestamp'},uid='leader')[0],200)
 check('cleanup rejected after heartbeat resumed',req('v2rooms/123456','DELETE',uid='leader')[0],401)
 check('leader cannot forge old heartbeat',req('v2rooms/123456/heartbeat','PUT',now-4000000,uid='leader')[0],401)
 check('player cannot write heartbeat',req('v2rooms/123456/heartbeat','PUT',{'.sv':'timestamp'},uid='player')[0],401)
 check('other project root protected',req('rooms','DELETE',uid='leader')[0],401)
 check('cannot enumerate rooms',req('v2rooms',uid='leader')[0],401)
 Path('docs/cleanup-emulator-results.json').write_text(json.dumps({'environment':'Firebase RTDB emulator 4.11.2; isolated demo namespace','passed':results},indent=2))
finally:proc.terminate();proc.wait(timeout=10)
