/**
 * 
 * col 1 max to min
 * col 2 and col 3 min to max
 * 
 */

export const findMinIndex = (n1 :number ,n2: number,n3: number) => {
    var min: number = Math.min(n1,n2,n3);
    if (min === n1) return 0;
    if (min === n2) return 1;
    return 2;
}
export const merge = (col1: number[], col2: number[], col3: number[]) : number[] => {
    var s1 = col1.length - 1; var e1 = 0;
    var s2 = 0; var e2 = col2.length - 1;
    var s3 = 0; var e3 = col3.length - 1;
    const result: number[] = [];
    while (s1 >= e1 || s2 <= e2 || s3 <= e3) {
        var v1 = s1<e1 ? Infinity :col1[s1]
        var v2 = s2>e2 ? Infinity :col2[s2]
        var v3 = s3>e3 ? Infinity :col3[s3]
        const minIndex = findMinIndex(v1, v2, v3);
        if (minIndex === 0){
            result.push(col1[s1]);
            s1--;
        } else if (minIndex === 1) {
            result.push(col2[s2]);
            s2++;
        } else {
            result.push(col3[s3]);
            s3++;
        }
    }
    
    return result;
}

var col1: number[] = [9,6,4,3,3]
var col2: number[] = [1,2,3,5,5,5]
var col3: number[] = [2,4,5,6,6,6,6]

console.log(merge(col1, col2, col3))