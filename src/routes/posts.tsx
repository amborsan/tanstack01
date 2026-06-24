
import { createFileRoute } from '@tanstack/react-router'
import Posts from '../components/posts/posts'


export const Route = createFileRoute('/posts')({
  component: Posts,
})

