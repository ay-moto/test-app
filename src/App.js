import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import PostList from './PostList'
import { PostDetail } from './PostDetail'
import Contact from './Contact'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App