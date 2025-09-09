let fruits=["Apple","WaterMelon","MuskMelon","Banana"];
fruits.forEach(printFruit)
function printFruit(currentElement,index,totalArray){
    console.log(currentElement,index,totalArray);
    
}
fruits.map(function(currentElement,index,totalArray){
    console.log(currentElement,index,totalArray);
    
})