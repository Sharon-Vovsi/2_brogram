export default function Layout(props) {
    
    const {children} = props

    const header = (
        <header>
            <h1 className="text-gradient">The Brogram</h1>
            <p><strong>The 30 Simplle Workout Program</strong></p>
        </header>
    )

    const footer = (
        <footer><p>Build by <a href="" target="_blank">SharonVovsi</a><br/>Styled with<a
        href="https://www.fantacss.smoljames.com" target="_blank">FantaCSS</a></p></footer>
    )
    
    return (
        <>
            {header}
            {children}
            {footer}
        </>
    )
}