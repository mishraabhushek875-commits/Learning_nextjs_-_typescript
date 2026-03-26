//(Generic)
//============================


//yha par humne kya kra ki type inference kra yani ki humne koi datatyep define nhi kra par jo vlaue di usi ke hisab se type apme ap defin ehogya 
function hello<T>(a:T,b:T):T{
  return b
}

hello(85,85)

//type annotation phle define krdo type run time par 
function helloy<T>(a:T,b:T):T{
  return b
}

helloy<number>(85,85)


//mainly hum generics tab use krte hai jab hume kuc variables ka data type us wakht n pta ho jab schema ya interface bna rhe ho par jab run kre tab uski value ke hisab se vo apna datatype apne ap vlaue ke hisab se defne krle tab hum geenric use krte hai 

//eg1

function identity<K>(value:K):K{
  return value;
}

identity<number>(7)

//EG 2 
interface BOX<T>{
  value:T;
}

const stringBox :BOX<string>={value:"Hi"};

//=======================================