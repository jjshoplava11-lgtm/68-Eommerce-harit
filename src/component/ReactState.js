import { useState } from 'react';

// สอนการใช้งาน useState ใน React
const ReactState = () => {
    const [name, setName] = useState('achi');
    const [age, setAge] = useState(18);

    const updateInfo = () => {
        setName('achi');
        setAge(18);
    };

    // กำหนด style object
    const containerStyle = {
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f0f8ff',
        padding: '30px',
        margin: '40px auto',
        width: '300px',
        textAlign: 'center',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    };

    const headingStyle = {
        color: '#333',
        marginBottom: '10px',
    };

    const buttonStyle = {
        padding: '10px 20px',
        fontSize: '1rem',
        color: 'white',
        backgroundColor: '#007bff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    };

    const buttonHoverStyle = {
        backgroundColor: '#0056b3',
    };

    return (
        <div style={containerStyle}>
            <h1 style={headingStyle}>Name: {name}</h1>
            <h1 style={headingStyle}>Age: {age}</h1>
            <button
                style={buttonStyle}
                onMouseOver={e => e.target.style.backgroundColor = buttonHoverStyle.backgroundColor}
                onMouseOut={e => e.target.style.backgroundColor = buttonStyle.backgroundColor}
                onClick={updateInfo}
            >
                Update Info
            </button>
        </div>
    );
};

export default ReactState;
