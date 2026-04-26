import { useState } from 'react'
import { books as bookData } from '../constants/mockData'
import Bookcard from './Bookcard'
import SideCard from './SideCard';
import styles from './Books.module.css'
import Searchbox from './Searchbox';

function Books() {

    const [books, setbooks] = useState(bookData);
    const [liked, setliked] = useState([]);
    const [search, setsearch] = useState([]);

    const handlelikelist = (book, status) => {
        if (status) {
            const newlikelist = liked.filter((i) => i.id != book.id);
            setliked(newlikelist)
        }
        else {
            setliked((liked) => [...liked, book]);
        }
    }

    const searchhandler = () => {
        if (search) {
            const newbooks = bookData.filter((book) => book.title.toLowerCase().includes(search));
            setbooks(newbooks);
    } else { 
        setbooks(bookData);
        
    }
        };
        

    return (
        <>
        <Searchbox search={search} setsearch={setsearch} searchhandler={searchhandler}/>
            <div className={styles.container}>
                <div className={styles.cards}>
                    {books.map((book) => (<Bookcard key={book.id} data={book} handlelikelist={handlelikelist} />))}
                </div>

                {!!liked.length &&
                    <div className={styles.favorite}>
                        <h4>Favorites</h4>
                        {liked.map(book => <SideCard key={book.id} data={book} />)}</div>}

            </div>
        </>
    )
}

export default Books