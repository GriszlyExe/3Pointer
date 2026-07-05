import { merge } from "./14";

// col1 max->min (descending), col2 & col3 min->max (ascending)
var col1: number[] = [9,6,4,3,3]
var col2: number[] = [1,2,3,5,5,5]
var col3: number[] = [2,4,5,6,6,6,6]

console.log("col1:", col1);
console.log("col2:", col2);
console.log("col3:", col3);
console.log("merged:", merge(col1, col2, col3));
