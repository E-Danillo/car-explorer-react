import { useState } from 'react'

function escapeRegex(str) {
return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function SearchInput({ allMakes, onSelect }) {
const [query, setQuery] = useState('')
const [filtered, setFiltered] = useState([])
const [open, setOpen] = useState(false)

function handleInput(e) {
    const val = e.target.value
    setQuery(val)

    if (!val.trim()) {
    setOpen(false)
    setFiltered([])
    return
    }

    const results = allMakes
    .filter(m => m.MakeName.toLowerCase().includes(val.toLowerCase()))
    .slice(0, 8)

    setFiltered(results)
    setOpen(true)
}

function handleSelect(make) {
    setQuery(make.MakeName)
    setOpen(false)
    setFiltered([])
    onSelect(make)
}

function handleBlur() {
    setTimeout(() => setOpen(false), 150)
}

return (
    <div className="field">
    <label>Marca</label>
    <div className="search-wrapper" id="searchWrapper">
        <span className="search-icon">⌕</span>
        <input
        type="text"
        value={query}
        onChange={handleInput}
        onBlur={handleBlur}
        placeholder={allMakes.length === 0 ? 'Carregando...' : 'Buscar marca...'}
        disabled={allMakes.length === 0}
        autoComplete="off"
        />
        {open && (
        <div className="dropdown open">
            {filtered.length === 0 ? (
            <div className="dropdown-empty">Nenhuma marca encontrada</div>
            ) : (
            filtered.map(make => {
                const regex = new RegExp('(' + escapeRegex(query) + ')', 'gi')
                const highlighted = make.MakeName.replace(regex, '<em>$1</em>')
                return (
                <div
                    key={make.MakeId}
                    className="dropdown-item"
                    onMouseDown={() => handleSelect(make)}
                    dangerouslySetInnerHTML={{ __html: highlighted }}
                />
                )
            })
            )}
        </div>
        )}
    </div>
    </div>
)
}

export default SearchInput