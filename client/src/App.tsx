import styles from './App.scss'
import Landing from './Landing'
import TopVideoMessages from './sections/TopVideoMessages'
import TopImageMessages from './sections/TopImageMessages'
import Header from './Header'
import SwearWords from './sections/SwearWords'
import TopReplies from './sections/TopReplies'
import MessagesByChannel from './sections/MessagesByChannel'
import TopTextMessages from './sections/TopTextMessages'
import StatsByUser from './sections/StatsByUser'
import ServerStats from './sections/ServerStats'

const App = () => {
  return (
    <>
      <Landing />

      <div class={styles.stats}>
      </div>
    </>
  )
}

export default App
