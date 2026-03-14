let isValid=function(word){
    let stack=[];

    for(let i=0;i<word.length;i++){
        if(word[i]=='(' || word[i]=='{' || word[i]=="["){
            stack.push(word[i]);
        }else{
            if (stack.length==0){
                return false;
            }
            let val=stack.pop();
            if((word[i]==')' && val!='(') || (word[i]=='}' && val!='{')||(word[i]==']' && val!='[')){
                return false;
            }
        }
    }

    return stack.length==0;
}

console.log(isValid("()[]{}"));