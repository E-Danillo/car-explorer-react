import { useState, useEffect } from 'react'
import SearchInput from './components/SearchInput'
import ModelsList from './components/ModelsList'
import './App.css'

const BASE = 'https://vpic.nhtsa.dot.gov/api/vehicles'

function App() {
  const [allMakes, setAllMakes] = useState([])
  const [selectedMake, setSelectedMake] = useState(null)
  const [models, setModels] = useState([])
  const [status, setStatus] = useState({ msg: '', type: '' })
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadBrands()
  }, [])

  async function loadBrands() {
    setStatus({ msg: 'Carregando marcas...', type: 'loading' })
    try {
      const res = await fetch(BASE + '/GetMakesForVehicleType/car?format=json')
      const data = await res.json()
      const sorted = (data.Results || []).sort((a, b) =>
        a.MakeName.localeCompare(b.MakeName)
      )
      setAllMakes(sorted)
      setStatus({ msg: '', type: '' })
    } catch {
      setStatus({ msg: 'Erro ao carregar marcas. Verifique sua conexão.', type: 'error' })
    }
  }

  async function loadModels() {
    if (!selectedMake) return
    setLoading(true)
    setStatus({ msg: 'Buscando modelos...', type: 'loading' })
    setModels([])
    setShowResults(false)

    try {
      const res = await fetch(BASE + '/GetModelsForMakeId/' + selectedMake.MakeId + '?format=json')
      const data = await res.json()
      const sorted = (data.Results || []).sort((a, b) =>
        a.Model_Name.localeCompare(b.Model_Name)
      )
      setModels(sorted)
      setShowResults(true)
      setStatus({ msg: '', type: '' })
    } catch {
      setStatus({ msg: 'Erro ao carregar modelos.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <h1>AUTO FINDER</h1>
        <p>Selecione a marca e explore os modelos</p>
      </div>
      <div className="card-body">
        <SearchInput
          allMakes={allMakes}
          onSelect={(make) => {
            setSelectedMake(make)
            setShowResults(false)
            setModels([])
            setStatus({ msg: '', type: '' })
          }}
        />
        <button
          className="btn"
          onClick={loadModels}
          disabled={!selectedMake || loading}
        >
          BUSCAR MODELOS
        </button>
        <div className={`status${status.type ? ' ' + status.type : ''}`}>
          {status.msg}
        </div>
      </div>
      {showResults && (
        <ModelsList models={models} />
      )}
    </div>
  )
}

export default App