import { useState } from 'react'
import './App.css'
import QRPage from './pages/QRPage'
import ViewDetails from './pages/ViewDetails'

function App() {
  const [page, setPage] = useState('qr')

  const navigate = (p) => setPage(p)

  return (
    <>
      {page === 'qr' && <QRPage navigate={navigate} />}
      {page === 'details' && <ViewDetails navigate={navigate} />}
    </>
  )
}

export default App
