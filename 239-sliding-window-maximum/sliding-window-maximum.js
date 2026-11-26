/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function(nums, k) {

  let answer = []
  let dq = []

  for(let right = 0;right<nums.length;right++){

    if(dq.length > 0 && dq[0] <= right - k){
        dq.shift()
    }

    while(dq.length > 0 && nums[dq[dq.length - 1]] <= nums[right]){
        dq.pop()
    }

    dq.push(right)

    if(right >= k-1){
        answer.push(nums[dq[0]])
    }
  }  

  return answer
};