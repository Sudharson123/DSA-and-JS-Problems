const arrayToFlat=[[[[1],[2,3],[5,[6,[[7]]]]]]]

function flat(arr,res=[]){
    if(!Array.isArray(arr)){
        res.push(arr)
       return
    }
    else{
        new Array(arr?.length)?.fill("-")?.forEach((item,index)=>flat(arr?.[index],res))  
    } 
    return res
}

console.log(flat(arrayToFlat))