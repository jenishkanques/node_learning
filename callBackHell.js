// setTimeout(() => {
//     console.log("ok call 1");
// }, 1000);

// const handleCallAsync = (value, callBack, prev) => {
//     setTimeout(() => {
//         console.log(value);
//         callBack(prev)
//     }, 1000);
// }

// handleCallAsync("1", (value) => {
//     setTimeout(() => {
//         console.log(value);
//         handleCallAsync("3", (value) => {
//             setTimeout(() => {
//                 console.log(value);
//                 handleCallAsync("5", (value) => {
//                     setTimeout(() => {
//                         console.log(value);
//                     }, 1000)
//                 }, "6")
//             }, 1000)
//         }, "4")
//     }, 1000)
// }, "2")


// do with recursion

const data = [{
    num: 1,
    timeOut: 1000,
}, {
    num: 2,
    timeOut: 2000,
}, {
    num: 3,
    timeOut: 3000,
}, {
    num: 5,
    timeOut: 5000,
}, {
    num: 6,
    timeOut: 1000,
}, {
    num: 7,
    timeOut: 1000,
}, {
    num: 8,
    timeOut: 1000,
}, {
    num: 9,
    timeOut: 2000,
}, {
    num: 10,
    timeOut: 1000,
}];
let index = 0;

const callBackHell = () => {
    if (index < data?.length) {
        setTimeout(() => {
            console.log(data?.[index++]?.num);

            return callBackHell();
        }, data?.[index]?.timeOut ?? 1000);
    }
    return;
}

callBackHell();



