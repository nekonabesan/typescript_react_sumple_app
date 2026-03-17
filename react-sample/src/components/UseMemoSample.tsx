import React, { useState, useMemo } from "react";

export const UseMemoSample = () => {
    const [test, setTest] = useState('')
    const [items, setItems] = useState<string[]>([])

    const onChageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTest(e.target.value)
    }

    const onClickButton = () => {
        setItems(prevItems => {
            return [...prevItems, test]
        })
        setTest('')
    }

    const numberOfCharacters1 = items.reduce((sub, item) => sub + item.length, 0)

    const numberOfCharacters2 = useMemo(() => {
        return items.reduce((sub, item) => sub + item.length, 0)
    }, [items])


    return (
        <div>
            <p>useMemoSample</p>
            <div>
                <input type="text" value={test} onChange={onChageInput} />
                <button onClick={onClickButton}>Add</button>
            </div>
            <div>
                {items.map((item, index) => (
                    <p key={index}>{item}</p>
                ))}
            </div>
            <div>
                <p>Total Number of Characters1: {numberOfCharacters1}</p>
                <p>Total Number of Characters2: {numberOfCharacters2}</p>
            </div>
        </div>
    )
}
