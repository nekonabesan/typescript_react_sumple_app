const Hello = () => {
    const text = 'Hello, React!'
    const onClick = () => {
        alert('Hello')
    }

    return (
        <div onClick={onClick}>
            {text}
        </div>
    )
}

export default Hello