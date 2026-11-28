const groups = [
  ["PIPELINE",["Filter even numbers","Convert strings to uppercase","Find string lengths","Remove duplicates","Sort numbers","Sort strings","Limit first N values","Skip first N values","Filter names by prefix","Normalize and collect strings"]],
  ["COLLECT",["Convert stream to Set","Convert list to Map","Join strings","Count elements","Sum values","Average values","Find minimum","Find maximum","Summarize statistics","Partition numbers"]],
  ["GROUP",["Group strings by length","Group employees by department","Count by department","Sum salary by department","Word frequency","Character frequency","Find duplicate elements","Find unique elements","Group by first character","Group employees by role"]],
  ["REDUCE",["Second-highest number","Third-highest number","Find first matching value","Check all match","Check any match","Check none match","Reduce numbers to sum","Find longest string","Find shortest string","Handle Optional result"]],
  ["FLATTEN",["Flatten nested lists","Unique words from sentences","Extract employee names","Sort employees by salary","Sort by multiple fields","Find top 3 salaries","First non-repeated character","Find common list elements","Merge multiple lists","Second-highest employee salary"]],
  ["ARRAY",["Find largest element","Find second-largest element","Reverse an array","Remove array duplicates","Move zeros to end","Find missing number","Find single number","Merge sorted arrays","Array intersection","Rotate array"]],
  ["STRING",["Reverse a string","Check palindrome","Check anagram","First non-repeating character","Find repeated character","Count vowels","Reverse words","Longest common prefix","Remove duplicate characters","Check string rotation"]],
  ["HASH",["Two Sum","Element frequency","Find duplicates","Common elements","Most frequent element","Check equal frequencies","Find pair with target sum","Unique intersection","Longest consecutive sequence","Distinct values in sliding window"]],
  ["SEARCH",["Maximum window sum","Average of each window","Maximum vowels in window","Longest substring without repetition","Minimum size subarray sum","Iterative binary search","Recursive binary search","First and last position","Search insert position","Integer square root"]],
  ["STRUCTURE",["Valid Parentheses","Implement stack","Implement queue","Queue using two stacks","Evaluate postfix expression","Bubble Sort","Selection Sort","Insertion Sort","Kth largest element","Majority element"]]
];
const ranges = [[1,10],[11,20],[21,30],[31,40],[41,50],[51,60],[61,70],[71,80],[81,90],[91,100]];
export const questions = groups.flatMap(([fingerprint,titles],g)=>titles.map((title,i)=>{
 const id=ranges[g][0]+i;
 return {id,fingerprint,title,difficulty:(g===0||g===5||g===6||g===7||g===8||g===9)?"Easy":"Easy",statement:"Solve the following Java interview problem. Write a clear solution, explain your approach, and consider edge cases.",exampleInput:"Use a small representative input for this problem.",exampleOutput:"Expected result based on the problem",approach:"Identify the core operation or pattern. Prefer a simple readable solution, then discuss time and space complexity.",tags:[fingerprint.toLowerCase()]};
}));
