import { useState } from 'react';

const FromText = () => {
    const [name, setName] = useState('');

    const formHandler = (event) => {
        event.preventDefault(); // ป้องกันการรีเฟรชหน้าเว็บ
        alert('Name : ' + name);
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            backgroundColor: '#f0f0f0'
        }}>
            <form onSubmit={formHandler} style={{
                backgroundColor: '#fff',
                padding: '30px',
                borderRadius: '10px',
                boxShadow: '0 0 10px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                width: '300px'
            }}>
                <input
                    type='text'
                    placeholder='Enter your name'
                    onChange={e => setName(e.target.value)}
                    style={{
                        padding: '10px',
                        borderRadius: '5px',
                        border: '1px solid #ccc',
                        fontSize: '16px'
                    }}
                />
                <input
                    type='submit'
                    value='Submit'
                    style={{
                        padding: '10px',
                        borderRadius: '5px',
                        border: 'none',
                        backgroundColor: '#007bff',
                        color: 'white',
                        fontSize: '16px',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s'
                    }}
                    onMouseOver={e => e.target.style.backgroundColor = '#0056b3'}
                    onMouseOut={e => e.target.style.backgroundColor = '#007bff'}
                />
            </form>
        </div>
    );
};

export default FromText;