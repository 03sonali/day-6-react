import React from 'react'

function Example() {

    // destructuring.....

    // let book =["JS", 200, 150]
    // let name = book[0]
    // let page = book[1]
    // let price = book[2]

    // console.log(price);

    // var employee ={
    //     fname : 'sonali',
    //     lname : 'tapaniya',
    //     dob : '2003'
    // }

    // const{fname, lname, dob} = employee;
    // console.log(employee);
    // console.log(fname, lname, dob);


    // filter

    // filter methid craete a new array filled with element
    // method does not execute the function for empty
    // not chnage original array

    // let ages = [24, 33, 11, 12, 25, 21]
    // let find = ages.filter(function(age){
    //     return age > 18
    // })

    // console.log(find);


    // reduce

    // reduce method execute a reducer function for array
    // reduce method return single value
    // method does not execute the function of array
    // not change original array

    let num = [1, 2, 34, 55, 4, 56, 67, 0]
    let max = num.reduce(function(a, b){
        return Math.max(a, b);
    })

    console.log(max);


  return (
    <div>
        
    </div>
  )
}

export default Example