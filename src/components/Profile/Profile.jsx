import React from 'react';
import { useSearchParams } from 'react-router-dom';

function ProfilePage() {
    const [searchParams] = useSearchParams();
    const userName = searchParams.get('user');

    return (
        <div style={{ padding: '20px' }}>
            <h2>Perfil de {userName}</h2>
            <p>Acá podrías ver más info del contacto seleccionado.</p>
        </div>
    );
}

export default ProfilePage;