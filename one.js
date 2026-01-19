let person={
    fn:"mahaa",
    ln:"vishnu",
    age:21,
    occupation:"student"
};
let person1=[{
    fn:"mahaa",
    ln:"vishnu",
    age:21,
    occupation:"student"
},{
    address:"salem",

}];
function greet(name){
    console.log('hello',name);
};
const greet2=function(name){
    console.log('hello',name);
};
greet2("vishnu");
console.log(greet(69));
console.log(person);
console.log(person1);
const greet3=(name)=>{console.log('hello',name);}
greet3("ddddd");