function getData1(callback){
    setTimeout(()=>{
        console.log("Lay thanh cong api 1");
        callback()
    },1000)
}
function getData2(callback){
    setTimeout(()=>{
        console.log("Lay thanh cong api 2");
        callback()
    },1000)
}
function getData3(){
    setTimeout(()=>{
        console.log("Lay thanh cong api 3");
    },1000)
}
function runAll(){
    
}