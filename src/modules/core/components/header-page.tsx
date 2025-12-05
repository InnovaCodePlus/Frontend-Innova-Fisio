

interface Props {
    title: string;
    description: string;
}

export const HeaderPage = (props: Props) => {

    const title = props.title;
    const description = props.description;

    return (
        <>
            {/* <head>
                <title>{ title }</title>
                <meta 
                    name="description" 
                    content={ description }
                />
            </head> */}
            <header className="pt-8">
                <div className="container">
                    <h1>{ title }</h1>
                    <p>{ description }</p>
                </div>
            </header>
        </>
    )
}
