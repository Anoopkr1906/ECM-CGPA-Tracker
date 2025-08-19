import './SemesterInput.css'

function SemesterInput({ semester, onUpdate, onRemove }) {
  const handleSemesterChange = (e) => {
    onUpdate(semester.id, 'semester', e.target.value)
  }
  
  const handleSGPAChange = (e) => {
    onUpdate(semester.id, 'sgpa', e.target.value)
  }
  
  const handleCreditsChange = (e) => {
    onUpdate(semester.id, 'credits', e.target.value)
  }

  return (
    <div className="semester-input">
      <div className="semester-row">
        <div className="input-group">
          <label htmlFor={`semester-${semester.id}`}>Semester</label>
          <input
            id={`semester-${semester.id}`}
            type="text"
            placeholder="e.g., Sem 1"
            value={semester.semester || ''}
            onChange={handleSemesterChange}
          />
        </div>
        
        <div className="input-group">
          <label htmlFor={`sgpa-${semester.id}`}>SGPA</label>
          <input
            id={`sgpa-${semester.id}`}
            type="number"
            placeholder="0.0"
            min="0"
            max="10"
            step="0.01"
            value={semester.sgpa || ''}
            onChange={handleSGPAChange}
          />
        </div>
        
        <div className="input-group">
          <label htmlFor={`credits-${semester.id}`}>Credits</label>
          <input
            id={`credits-${semester.id}`}
            type="number"
            placeholder="20"
            min="1"
            value={semester.credits || ''}
            onChange={handleCreditsChange}
          />
        </div>
        
        <button 
          className="remove-btn"
          onClick={() => onRemove(semester.id)}
          title="Remove semester"
          type="button"
        >
          ×
        </button>
      </div>
    </div>
  )
}

export default SemesterInput
