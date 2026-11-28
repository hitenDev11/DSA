/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
    let prefix =[]
    let suffix = []
    let prefixSum = 1
    let suffixSum = 1
    let answer = []
  
    for(let i = 0;i<nums.length;i++){

         prefixSum *= nums[i]
        prefix.push(prefixSum)
    }

    for(let i = nums.length -1;i >= 0;i--){

        suffixSum *= nums[i]
        suffix[i] = suffixSum
    }

    for(let i = 0;i<nums.length;i++){
        let left = 0
        let right = 0

        if(i === 0){
            left = 1
            right = suffix[i+1]
        }else if(i === nums.length -1){
            left = prefix[i-1]
            right = 1
        }else {
            left = prefix[i-1]
            right = suffix[i+1]
        }

        let total = left * right
        answer.push(total)
    }

    return answer
};