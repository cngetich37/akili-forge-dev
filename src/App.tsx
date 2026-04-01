import { Layout } from './components/Layout'
import { Hero } from './components/Hero'
import { Toaster } from 'sonner'
import './globals.css'

function App() {
  return (
    <Layout>
      <Hero />
      <Toaster position="top-center" expand={false} richColors />
    </Layout>
  )
}

export default App