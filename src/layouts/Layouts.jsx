import styles from './Layouts.module.css'

function Layouts({ children }) {
    return (
        <>
            <header className={styles.header}>
                <h2>Book App</h2>
                <p><a href='#'>book reader</a>| Enjoy reading books ! </p>
            </header>

            {children}

            <footer className={styles.footer}>
                <p>Developed By M.Javad.Sa</p>
            </footer>
        </>
    )
}

export default Layouts