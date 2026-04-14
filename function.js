var nof = 3;
var ref = [2,3,4,5,3,2,6,7,3,2,3,4,1,7,1,4,3,2,3,4,7];
var n = ref.length;
var nof,nor,flag=0,frm=[],pf=0,victim=-1;
var recent=[],lrucal = [],count = 0;
for(i=0;i<nof;i++){
    frm[i] = -1;
    lrucal[i] = 0;
}
for(i=0;i<n;i++){
    flag = 0;
    for(j=0;j<nof;j++){
        if(frm[j]==ref[i]){
        flag = 1;
        break;
    }
    }
    if(flag == 0){
        count++;
        if(count<=nof)
            victim++;
        else
            victim = lruvictim();
        pf++;
        frm[victim] = ref[i];
    }
    recent[ref[i]] = i;
    for(j=0;j<nof;j++)
        console.log(frm[j],recent[frm[j]]);
}
console.log(pf);
function lruvictim(){
    var m,n,temp1,temp2;
    for(m=0;m<nof;m++){
        temp1 = frm[m];
        lrucal[m] = recent[temp1];
    }
    temp2 = lrucal[0];
    for(n=1;n<nof;n++){
        if(temp2>lrucal[n])
            temp2 = lrucal[n];
    }
    for(m=0;m<nof;m++){
        if(ref[temp2]==frm[m])
        {
            console.log(temp2+'@');
            return m;
        }
    }
    return 0;
}