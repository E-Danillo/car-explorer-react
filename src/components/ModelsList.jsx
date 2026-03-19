function ModelsList({ models }) {
return (
    <div className="results">
    <div className="results-header">
        <span>Modelos encontrados</span>
        <span className="count-badge">{models.length}</span>
    </div>
    <ul className="models-list">
        {models.length === 0 ? (
        <li style={{ color: 'var(--muted)', opacity: 1 }}>
            Nenhum modelo encontrado.
        </li>
        ) : (
        models.map((model, i) => (
            <li
            key={model.Model_Id}
            style={{ animationDelay: `${i * 30}ms` }}
            >
            {model.Model_Name}
            </li>
        ))
        )}
    </ul>
    </div>
)
}

export default ModelsList