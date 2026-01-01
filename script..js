let ans=0;
function ads(...num){
    for(let i=0;i<num.length;i++){
      ans+=num[i];
    }
    
}
ads(4,5,4,32,6,7,3,6,7);
console.log(ans);