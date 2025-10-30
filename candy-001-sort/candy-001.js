

// 編號：CANDY-001
// 程式語言：JavaScript
// 題目：找出陣列裡最小的兩個值的總和
// 例如：
//   [15, 28, 4, 2, 43] 印出 6
//   [23, 71, 33, 82, 1] 印出 24


function sumOfSmallestValues(arr) {
    let smallest = 999999999;
    let secondSmallest= 999999999;   

            for(let b=0;b<arr.length;b++){     //判斷是否最小值
                let value = arr[b];
                if(value < smallest){ 
                 secondSmallest = smallest ;  //把小於smallest的值丟給secondSmallest 讓第二個if能判斷           
                 smallest = value;            //讀取到的陣列資料儲存 給下一輪迴圈裡的if判斷是否小於最小值
                }
                else if(value < secondSmallest){  //判斷是否大於最小值 且小於第二小值
                 secondSmallest = value;      
                }
            }                
            return smallest+secondSmallest ;         
    }


const list1 = [19, 5, 42, 2, 77];
const list2 = [23, 15, 59, 4, 17];

console.log(sumOfSmallestValues(list1)); // 印出 7
console.log(sumOfSmallestValues(list2)); // 印出 19

