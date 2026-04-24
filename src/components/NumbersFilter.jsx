import React from 'react'

export default function NumbersFilter() {
    
    const numbers = [1, 2, 3, 4, 5]
    
    const test = numbers.filter((number)=>(number>3))//the callback function within returns true or false, the filter method returns the filtered array

    const jsxNumbers = test.map((number) => <p key={number}>{number}</p>)


    return (
        <div>{jsxNumbers}</div>
    )


}