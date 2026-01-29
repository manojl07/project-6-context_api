import React from 'react'
import {posts} from '../data/posts'
import BlogCard from '../components/BlogCard'

const Home = () => {
  return (
    <div className='p-6 grid lg:grid-cols-4 lg:px-20 py-10 md:grid-cols-3 gap-6'>
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  )
}

export default Home