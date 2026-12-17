import {Routes,Route} from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Blogs from './pages/Blogs'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
export default function App(){return <Routes><Route element={<Layout/>}>
<Route index element={<Home/>}/><Route path="about" element={<About/>}/><Route path="blogs" element={<Blogs/>}/><Route path="blogs/:id" element={<BlogPost/>}/><Route path="contact" element={<Contact/>}/><Route path="admin" element={<Admin/>}/><Route path="*" element={<Home/>}/>
</Route></Routes>}
