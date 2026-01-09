/*============= Assignment 3 =============*/

/*============= Bonus Question =============*/

var majorityElement = function (nums) {
  var countNums = {};

  for (let num of nums) {
    countNums[num] = (countNums[num] || 0) + 1;
    if (countNums[num] > nums.length / 2) {
      return num;
    }
  }
};

console.log(`Bonus Question Result: ${majorityElement([2, 2, 1, 1, 1, 2, 2])}`);

/*=======================================*/
