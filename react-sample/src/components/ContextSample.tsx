import React from "react";

const titleContext = React.createContext('')

const Title = () => {
    return (
        <titleContext.Consumer>
            {(title) => {
                return <h1>{title}</h1>
            }}
        </titleContext.Consumer>
    )
}

const Header = () => {
    return (
        <div>
            <Title />
        </div>
    )
}

const Page = () => {
    const title = 'React Book'

    return (
        <titleContext.Provider value={title}>
            <Header />
        </titleContext.Provider>
    )
}

export default Page