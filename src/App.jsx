import { Routes, Route } from 'react-router'
import LibraryMain from './Components/LibraryMain'
import LibraryLogin from './Components/LibraryLogin'
import LibraryFooter from './Components/LibraryFooter'
import Office from './Components/Office'

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LibraryLogin />} />
        <Route path='/office' element={<Office />} />
        <Route path='/main' element={<LibraryMain />} />
      </Routes>

      <LibraryFooter />
    </div>
  )
}

export default App
