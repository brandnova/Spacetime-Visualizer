// src/components/ObjectList.jsx

export default function ObjectList({ objects, selectedId, onSelect, onDelete }) {
  if (objects.length === 0) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center', 
        color: '#666',
        fontSize: '13px'
      }}>
        No objects yet. Add one using the button below!
      </div>
    );
  }

  return (
    <div style={{ 
      maxHeight: '200px', 
      overflowY: 'auto',
      marginBottom: '15px'
    }}>
      {objects.map((obj) => (
        <div
          key={obj.id}
          onClick={() => onSelect(obj.id)}
          style={{
            padding: '10px',
            marginBottom: '8px',
            background: selectedId === obj.id 
              ? 'rgba(255, 107, 107, 0.2)' 
              : 'rgba(255, 255, 255, 0.05)',
            border: selectedId === obj.id 
              ? '2px solid #ff6b6b' 
              : '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
          onMouseEnter={(e) => {
            if (selectedId !== obj.id) {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            }
          }}
          onMouseLeave={(e) => {
            if (selectedId !== obj.id) {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Color indicator */}
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: obj.color,
              boxShadow: `0 0 10px ${obj.color}`,
              flexShrink: 0
            }} />
            
            {/* Object info */}
            <div>
              <div style={{ 
                fontWeight: 'bold', 
                fontSize: '13px',
                color: '#f5f5f0'
              }}>
                {obj.name}
              </div>
              <div style={{ 
                fontSize: '11px', 
                color: '#aaa',
                marginTop: '2px'
              }}>
                Mass: {obj.mass} | G: {obj.gravitationalConstant.toFixed(2)}
              </div>
            </div>
          </div>
          
          {/* Delete button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(obj.id);
            }}
            style={{
              background: 'rgba(255, 0, 0, 0.2)',
              border: '1px solid rgba(255, 0, 0, 0.4)',
              color: '#ff6b6b',
              padding: '4px 8px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '11px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 0, 0, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 0, 0, 0.2)';
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
