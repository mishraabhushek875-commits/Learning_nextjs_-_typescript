let a:number;
a=78

let b:string;
b="abhii"

let isOnline:boolean;
isOnline=true

let arr:string[];
//yha par huumne array ki bhi type define krdi hai isme bas stirng type ke eleenmnts hi askte hai 
arr=["abhi","43","faldu"]

//ab isis arrya me ek type hota hai tuple ye kafi strict hota hai isme jitte elemnts or datatypes define hote hi bas utte hi hum declare kr skte hai  ussejaida nhi 
let arrr:[number,String,boolean] ;
arrr=[87,"abhi",true]

//ab hum enmkause dekhenge mane ki fixed constants me jab hume slect krm hota hai jis name se seleckrna hota hai unhe name se conatst bnate hai 

enum role{
  "user", "admin"
}
//ab hum bas role i hi do me se select kr skte ho  iske alav hum koi ar value nhi dalskt hai
role.admin

//ek data type hhota hai any  jab hume koi varibale ais abnaan ota hai jime hum sare types ue kr skee tab hum usko aise hi chod de y usko any type ka data type defie krdete ahi 
let g:any;

g=43
g="aayush"
g=["ayushi"]
g=false

//--------syntax for datATYPES------//

// 1- (Array) 
let scores:number[]=[20,34,32 ,33];
let score:Array<string>=["aman","ravi"]

//-------------------------------------
// 2- (tuples)
//fixed length ,ordered with specific types 
let user:[String,number]=["Aman",22];

//-------------------------------------
//3- (function)is  me argumtnd pas krte wakht hi hume dATAA types define krn epadete hai ar yhi par hume return type bhi soln dekr define  krn padta hai 
function ayush(a:number,b:String):number{
  return -1//ye isk type number hi hoga 

}

ayush(43,"ayush")
//bydefault agr humne koi return type defin enhikrs to typescript void manleta hai uska return type 

//function me 
//(defaolut parameter ya argument )

//yha par aise tab hoota hai jab hume declare jaid akrne hote hai arguments par kuch argument s ap chate hai bas ek bar baki bar vo same value conatain rkhe jab tk hume use change n kre value o srgumets ki 
function ayushii(a:number,b:String="ayush"){
  //optional parameter,defaulr parameter
  
}
ayushii(75,"agrawal")
//to yha agr value dedenge to b ki vlaue vo hojayaeg par agr n de to bhi suki value by default (ayush) rhegi

//-----------------------------------------
// 5- 
// (type inference)
//agr ap sedha vlaue dlado kisi vrible me to usk datatype define krn ajaruri nhi hai 

let k=5;
//ab isme bs hum number type ka data hi dlskte hai 

//(tyep annotation)
let kl:number;
kl=85
//-------------------------------------

//6-type aliases isme hum ape pas se  types declare krte hai 
type ayush=number|String 

let ab:ayush//isk ayype jo hai vo aysuh hogayhai 
ab=87
ab="abcde"


type status ="success"|"error"|"pending"

let l:status

l="success"
l="error"
l="pending"


//----------------------------------

//object datatype 
type user={
  name:String,
  age:number
}//ye humen object ka  data type bnaya hia 

let j:user

j={
  name:"abhihsek",
  age:85
}

//optional proprties wala  object data type bnanba hai to vo bhi bnakste hai 

type post={
  description:String,
  image?:string
  likes:number
}//yha par iamge proprty jo hai vo optional hai usme chae to hum declrekre ya n kre 

let jjjj:post;
jjjj={
  description:"abhi",
  likes:94
}


//----------------------------------

//isme AB HUM function type ka data type declare krenge or usko usse krnege 

type Mathfun=(a:number,b:number)=>number
//yha par arrrow ke baad humne usk return type dekhaya hai kya return type hoga 

let rr:Mathfun=(a,b)=>{
  return a
}
//--------------------------------------
//interfaces object data type  ke bare me padenge ab hum log 

interface posting{
  describe:String,
  likes:number,
  image?:CharacterData
}

//ye inerface humesa objcts ke liye declare kre jate hai kisi bhi VARIABLE KE LIYE nhi
let obj:posting={
  describe:"abcdef",
  likes:56,
}

//difrrnce between interface and type is that hum interface objects par lagte bas or objects ko hum (extends) se combine , merge kr skte hai  laken hum type  variable pr laget ahia unse bane types ko hum   union , (&) se merge  kr skte hai 

//eg

type A ={
  a:number
}

type B={
  b:string
}

//ab combine krnhe don type  objectsvko 

type AB=A & B

let objects:AB={
a:87,
b:""
}

//par ye hum interface wale me extends se  kr skte hai 
interface Ac {
  a:number
}
interface Bc extends Ac{
  b:string
}

let objk:Bc ={
  a:90,
  b:"bajdn"
  
}

