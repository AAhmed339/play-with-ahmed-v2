"""Live rules test using fresh anonymous test identities. No credentials are logged."""
import urllib.request,urllib.error,json,re,time,uuid,random
from pathlib import Path
key=re.search(r"apiKey:'([^']+)",Path('firebase-client.js').read_text())[1]
base='https://play-with-ahmed-default-rtdb.europe-west1.firebasedatabase.app/'
def request(url,method='GET',data=None):
 try:
  with urllib.request.urlopen(urllib.request.Request(url,data=None if data is None else json.dumps(data).encode(),method=method,headers={'Content-Type':'application/json'}),timeout=30)as r:return r.status,json.load(r)
 except urllib.error.HTTPError as e:return e.code,json.load(e)
def auth():
 status,x=request('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+key,'POST',{'returnSecureToken':True});assert status==200;return x
host,player=auth(),auth();code=str(random.randint(100000,999999));path='v2rooms/'+code+'/'
def db(part,who=host,method='GET',data=None):return request(base+path+part+'.json?auth='+who['idToken'],method,data)
checks=[]
def check(name,actual,expected):
 assert actual==expected,(name,actual,expected);checks.append(name);print('PASS',name)
check('create own room',db('meta',method='PUT',data={'host':host['localId'],'kind':'party','createdAt':{'.sv':'timestamp'}})[0],200)
check('host private write',db('private',method='PUT',data={'test':True,'roles':{'a':'mafia'},'answer':'hidden'})[0],200)
check('player cannot read private roles',db('private',player)[0],401)
check('player cannot overwrite score/state',db('private',player,'PUT',{'score':100})[0],401)
check('player cannot replace leader',db('meta',player,'PUT',{'host':player['localId'],'kind':'party','createdAt':{'.sv':'timestamp'}})[0],401)
check('host may publish private player view',db('views/'+player['localId'],method='PUT',data={'visible':'only own'})[0],200)
check('player reads own view',db('views/'+player['localId'],player)[0],200)
check('player cannot read leader view',db('views/'+host['localId'],player)[0],401)
check('player cannot change view',db('views/'+player['localId'],player,'PUT',{'score':999})[0],401)
check('player writes own request',db('requests/'+player['localId'],player,'PUT',{'id':str(uuid.uuid4()),'body':'{"action":"join"}','at':{'.sv':'timestamp'}})[0],200)
check('player cannot impersonate other sender',db('requests/'+host['localId'],player,'PUT',{'id':str(uuid.uuid4()),'body':'{}','at':{'.sv':'timestamp'}})[0],401)
check('player cannot read others requests',db('requests',player)[0],401)
check('unauthenticated cannot read room meta',request(base+path+'meta.json')[0],401)
for part in ['private','views/'+player['localId'],'requests/'+player['localId']]:db(part,method='DELETE')
Path('docs/live-security-results.json').write_text(json.dumps({'passed':checks,'date':'2026-12-02','environment':'production Firebase, disposable new identities; no existing game data touched'},indent=2))
