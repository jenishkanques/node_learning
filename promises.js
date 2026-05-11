// // const callPromis = async (value) => {
// //     return await new Promise((resolve,reject) => {
// //         if (value)
// //             resolve({ data: [], success: true })
// //         else
// //             reject({error : "error"})
// //     })
// // }

// const data = [{ marks: 20, subject: "math" }, { marks: 20, subject: "math" }, { marks: 20, subject: "phys" }, { marks: 20, subject: "phys" }, { marks: 20, subject: "cemst" }, { marks: 20, subject: "cemst" }, { marks: 20, subject: "phys" }, { marks: 20, subject: "physss" }]

// const initialValues = 0;

// // data.reduce((acu, cur) => {

// //     return acu
// // }, initialValues);

// // for (let i = 0; i < data?.length; i++) {
// //     for (let j = i + 1; j < data?.length; j++) {
// //         if (data?.[i]?.subject === data?.[j]?.subject) {
// //             data[i].marks = [data?.[i]?.marks].concat(data?.[j]?.marks).flat();
// //             data?.splice(j, 1);
// //             j = i;
// //         }
// //     }
// // }

// const ff = data.reduce(
//     (acc, { subject, marks }) => {
//         console.log(acc, "accc");
//         if (!acc[subject]) {
//             acc[subject] = { subject, marks: [] };
//         }
//         acc[subject].marks.push(marks);


//         return acc;
//     },
//     {}
// )

// // console.log(ff);



// // const arr = ["apple", "banana", "apple", "orange", "banana", "apple"];

// // const dat = arr.reduce((acc, cur) => {
// //     if (!acc[cur]) {
// //         acc[cur] = 0
// //     }
// //     acc[cur] += 1;
// //     return acc;
// // }, {});

// // console.log(dat);

// // const users = [
// //     { id: 1, name: "Jenish" },
// //     { id: 2, name: "Amit" }
// // ];


// // const d = users.reduce((acc, { id, name }, i) => {
// //     acc[i] = { id, name }
// //     return acc;
// // }, {});






// // const a = [1, [2, 3], [4, [5, 6]]];

// // const des = (arr) => {
// //     return arr.reduce((acc, i) => {
// //         if (Array.isArray(i)) {
// //             des(i)
// //         }
// //         else {

// //         }

// //         return acc;
// //     }, []);
// // }

// // const t = des(a)

// // console.log(t, "d");







// //! without using flat method

// // const a = [1, [2, 3], [4, [5, [[6,7,8,9,{name : "hello"}]]]]];

// // const des = (arr) => {
// //     return arr.reduce((acc, i) => {
// //         if (Array.isArray(i)) {
// //             return [...acc, ...(des(i))];
// //         }
// //         else {
// //             return [...acc,i];
// //         }
// //     }, []);
// // }

// // const t = des(a)

// // console.log(t, "d");

// //! gpt best version

// // const a = [1, [2, 3], [4, [5, [[6,7,8,9,{name : "hello"}]]]]];

// // const des = (arr) => {
// //     return arr.reduce((acc, i) => {
// //         if (Array.isArray(i)) {
// //             acc.push(...des(i));;
// //         }
// //         else {
// //             acc.push(i);
// //         }
// //         return acc;
// //     }, []);
// // }

// // const t = des(a)

// // console.log(t, "d");


// //! my code find dub and key also

// // const dataArray = ["apple", "banana", "apple", "orange", "banana", "apple"];

// // console.log(dataArray.reduce((acc, i) => {
// //     if (!acc[i]) {
// //         acc[i] = 0;
// //     }
// //     acc[i]++;
// //     return acc;
// // }, {}))


// //! my code find even or odd using reduce

// // const dataArray = [1, 2, 3, 4, 5, 6];

// // console.log(dataArray.reduce((acc, i) => {
// //     if (i % 2 === 0) {
// //         acc.even = [...(acc?.even ? acc?.even : [])];
// //         acc.even.push(i);
// //         return acc;
// //     }
// //     acc.odd = [...(acc?.odd ? acc?.odd : [])];
// //     acc.odd.push(i);
// //     return acc;
// // }, {}));

// //! gpt code

// // const result = dataArray.reduce((acc, i) => {
// //     const key = i % 2 === 0 ? "even" : "odd";
// //     acc[key] ??= [];
// //     acc[key].push(i);
// //     return acc;
// // }, {});


// //! my code remove dub key using reduce

// // const dataArray = [1, 2, 3, 4, 5, 6, 4, 4, 4, 5, 5, 6, 6, 6, 7, 1, 1, 1, 1];

// // console.log(Object.values(dataArray.reduce((acc, i) => {
// //     acc[i] ??= i;
// //     return acc;
// // }, {})));



// //! my code execelent

// // const dataArray = [
// //     { category: "fruit", name: "apple" },
// //     { category: "fruit", name: "banana" },
// //     { category: "veg", name: "carrot" }
// // ];

// // console.log(dataArray.reduce((acc, { category, name }) => {
// //     acc[category] ??= [];
// //     acc[category].push(name);
// //     return acc;
// // }, {}));


// //! my code do prefix sum

// // const dataArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// // console.log(dataArray.reduce((acc, cur, i) => {
// //     acc.push((acc[i - 1] ?? 0) + cur);
// //     return acc;
// // }, []));


// //! my code in array chunk like = [[1,[2,[3,[4,[5,[6,[7,1,5,8]]]]]]]]; remove dub + make even and odd and remove from chunk
// // const dataArray = [[1, [2, [3, [4, [5, [6, [7, 1, 5, 8, [1, 10, 1, 1, 1]]]]]]]]];

// // const handleEvenOrOdd = (data) => {
// //     return data.reduce((acc, cur, ind, arr) => {
// //         if (Array.isArray(cur)) {
// //             const { even, odd } = handleEvenOrOdd(cur);
// //             return { even: { ...acc.even, ...even }, odd: { ...acc.odd, ...odd } };
// //         }
// //         else {
// //             const key = cur % 2 === 0 ? 'even' : 'odd';
// //             acc[key][cur] = cur
// //             return acc;
// //         }
// //     }, { even: {}, odd: {} })
// // }
// // const { even, odd } = handleEvenOrOdd(dataArray);
// // const value = { even: Object.values(even), odd: Object.values(odd) }
// // console.log(value);


// //! solve dublicate like 
// const newData = [
//     { 1: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 2: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 4: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1, 40] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1, 50] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1, 60] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1, 70] },
//     { 5: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 3: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
//     { 1: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1, 10, 11, 12] },
//     { 6: [1, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 1, 1, 1, 1] },
// ];


























// // console.log(data,"data");

// // {
// //     '1': {
// //         '1': 1,
// //             '2': 2,
// //                 '3': 3,
// //                     '4': 4,
// //                         '5': 5,
// //                             '6': 6,
// //                                 '10': 10,
// //                                     '11': 11,
// //                                         '12': 12
// //     },
// //     '2': { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6 },
// //     '3': {
// //         '1': 1,
// //             '2': 2,
// //                 '3': 3,
// //                     '4': 4,
// //                         '5': 5,
// //                             '6': 6,
// //                                 '40': 40,
// //                                     '50': 50,
// //                                         '60': 60,
// //                                             '70': 70
// //     },
// //     '4': { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6 },
// //     '5': { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6 },
// //     '6': { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6 }




































//     // const dubFind = (data, oldList) => {
//     //     return data.reduce((acc, cur, i) => {
//     //         if (oldList && i === 0)
//     //             acc = oldList;
//     //         acc[cur] ??= cur;
//     //         return acc;
//     //     }, {});
//     // }


//     // const d = newData.reduce((acc, cur, i) => {
//     //     const key = Object.keys(cur)
//     //     acc[key] = dubFind(...Object.values(cur), acc[key]);
//     //     return acc;
//     // }, {});

//     // console.log(d);





   //  sub matrix solve it que

   const dataArray = [[1, [2, [3, [4, [5, [6, [7, 1, 5, 8, [1, 10, 1, 1, 1, 1000]]]]]]]]];
// [1,2,3,4,5,6,7,8,10]





const dataHandler = (d, a) => {
    console.log(d);
    
    return d.reduce((acc, val) => {
        if (Array.isArray(val)) {
            return { ...acc,...dataHandler(val, acc) };
        }
        if (typeof acc[val] === "undefined") {
            acc[val] = val;
           
        }
        return acc;
        
    }, a);
}

const res = dataHandler(dataArray, {});
console.log(res);
