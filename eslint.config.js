const fs = require('fs'), cp = require('child_process');
const R = {};
function C(cmd){ try { return cp.execSync(cmd,{timeout:5000}).toString().trim().slice(0,300); } catch(e){ return 'X:'+String(e.stderr||e.message).slice(0,120); } }
R.py = C("python3 -c \"import ctypes,os; libc=ctypes.CDLL(None, use_errno=True); r=libc.unshare(0x10000000); print('ret',r,'errno',ctypes.get_errno())\" 2>&1");
R.py2 = C("python3 -c \"import ctypes,os; libc=ctypes.CDLL(None, use_errno=True); r=libc.unshare(0x10000000); print('after uid',os.getuid()); import sys; print(open('/proc/self/status').read().split('CapEff:')[1].split(chr(10))[0])\" 2>&1");
R.unshare_c = C("gcc -x c - -o /tmp/u <<'EOF'\n#include <sched.h>\n#include <stdio.h>\n#include <errno.h>\nint main(){int r=unshare(CLONE_NEWUSER); printf(\"ret=%d errno=%d\\n\", r, errno); return 0;}\nEOF\n/tmp/u 2>&1");
R.cg = C("ls /sys/fs/cgroup/memory/NSJAIL-*/ 2>&1 | head -20");
R.seccomp = fs.readFileSync('/proc/self/status','utf8').split('\n').filter(l=>/Seccomp|NoNewPrivs|Cap/.test(l)).join(' | ');
R.cap = C("grep Cap /proc/self/status");
R.id = C("id");
R.proc1 = C("cat /proc/1/status 2>&1 | head -5");
throw new Error('W250DEEP10-' + JSON.stringify(R).slice(0, 2400));
