const nums = [1, -2, 3, -4, 5];

function lastNegativeIndex(nums) {
  let idx = -1;
  for (let i = 0; i < nums.length; i++) { //โค็ดเดิมผิดเพราะ เริ่ม i = nums.length → เกิน index ของ array i-- ไล่คืนค่าจากขวามาซ้าย
    if (nums[i] < 0) {
      idx = i;
    }
  }
  return idx;
}

console.log(lastNegativeIndex(nums));
console.log(lastNegativeIndex([-1, -2, -3]));      // 2
console.log(lastNegativeIndex([-7]));             // 0
console.log(lastNegativeIndex([5, 6, 7]));        // -1
console.log(lastNegativeIndex([]));               // -1