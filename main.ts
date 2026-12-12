[i]=(F=require('fs')).globSync('/input/*')
F.writeFileSync(i.replace(/in/g,'out'),(''+F.readFileSync(i)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))