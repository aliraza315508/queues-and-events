
export default function SourceReferences({ sources }) {

  if (!sources || sources.length === 0) {
    return null
  }

  return (

    <details className="ai-sources">

      <summary className="ai-sources-title">

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2v6h6" />
          <path d="m10 12-3 3 3 3" />
          <path d="m14 12 3 3-3 3" />
        </svg>

        <span>Sources ({sources.length})</span>

        <span className="ai-sources-arrow">
          ▾
        </span>

      </summary>


      <div className="ai-sources-list">

        {sources.map((source, index) => {

          const fullPath = String(
            source.source ?? 'Unknown'
          )

          const pathParts = fullPath
            .replace(/\\/g, '/')
            .split('/')

          const fileName = pathParts.at(-1)

          const serviceName = pathParts.find(
            part => part.endsWith('-service')
          ) || 'Project knowledge'

          return (

            <div
              className="ai-source-item"
              key={`${fullPath}-${source.chunk_index}-${index}`}
              title={fullPath}
            >

              <div className="ai-source-name">
                {fileName}
              </div>

              <div className="ai-source-metadata">

                {serviceName}

                {' · '}

                Chunk {source.chunk_index ?? 'Unknown'}

              </div>

              <div className="ai-source-path">
                {fullPath}
              </div>

            </div>

          )
        })}

      </div>

    </details>

  )
}
