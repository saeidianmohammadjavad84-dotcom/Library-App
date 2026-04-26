import { IoSearchSharp } from "react-icons/io5"
import styles from './SearchBox.module.css'

function Searchbox({search,setsearch,searchhandler}) {
  return (
    <div className={styles.search}>
        <input type='text' placeholder='Search Title' value={search} onChange={(e)=> setsearch(e.target.value.toLowerCase())}></input>
        <button  onClick={searchhandler}><IoSearchSharp/></button>
    </div>
  )
}

export default Searchbox