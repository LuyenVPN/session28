function getDataFromApi1() {
    return new Promise((res, reject) => {
        setTimeout(() => {
            console.log("Lay du lieu Api1 len giao dien thanh cong");
            res()
        }, 1000);
    })
}
function getDataFromApi2() {
    return new Promise((res, reject) => {
        setTimeout(() => {
            console.log("Lay du lieu Api2 len giao dien thanh cong");
            res()
        }, 1000);
    })
}
function getDataFromApi3() {
    return new Promise((res, reject) => {
        setTimeout(() => {
            console.log("Lay du lieu Api3 len giao dien thanh cong");
            res()
        }, 1000);
    })
}
async function runAllTask() {
    try {
        await getDataFromApi1()
        await getDataFromApi2()
        await getDataFromApi3()
    } catch (error) {
        console.log("error",error);
        
    }
}
runAllTask()