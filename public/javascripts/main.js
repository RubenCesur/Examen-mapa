document.addEventListener("DOMContentLoaded", function() {

    const map = L.map('map').setView([36.72016, -4.42034], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

  
    const itemsLista = document.querySelectorAll('.lugar-item');

   
    itemsLista.forEach(item => {
        const lat = parseFloat(item.getAttribute('data-lat'));
        const lng = parseFloat(item.getAttribute('data-lng'));
        const nombre = item.querySelector('h6').innerText;

        if (!isNaN(lat) && !isNaN(lng)) {
            L.marker([lat, lng])
                .addTo(map)
                .bindPopup(`<b>${nombre}</b>`);
        }
    });
    
    itemsLista.forEach(item => {
        item.addEventListener('click', function() {
            const lat = parseFloat(this.getAttribute('data-lat'));
            const lng = parseFloat(this.getAttribute('data-lng'));
            const nombre = this.querySelector('h6').innerText;

            map.flyTo([lat, lng], 17);
            
            L.marker([lat, lng]).addTo(map)
                .bindPopup(`<b>${nombre}</b>`)
                .openPopup();
        });
    });

    const btnLogin = document.getElementById('btn-mi-ubicacion');
    if (btnLogin) {
        btnLogin.addEventListener('click', () => {
            if (btnLogin.innerText.includes("Login")) {
                Swal.fire({
                    title: 'Iniciar Sesión',
                    html: `
                        <labe>Usuario</label>
                        <input type="text" id="user" class="swal2-input"  >
                        <label>Contraseña</label>
                        <input type="password" id="pass" class="swal2-input" >`,
                    confirmButtonText: 'Entrar',
                    cancelButtonText: 'Cancelar',
                    showCancelButton: true,
                    preConfirm: () => {
                        return { 
                            usuario: Swal.getPopup().querySelector('#user').value,
                            contrasena: Swal.getPopup().querySelector('#pass').value 
                        }
                    }
                }).then((result) => {
                    if (result.isConfirmed) {
                        fetch('/api/login', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(result.value)
                        })
                        .then(res => res.json())
                        .then(data => {
                            if (data.loginOk) {
                                btnLogin.innerText = 'Log Out';
                                btnLogin.classList.replace('btn-outline-info', 'btn-danger');
                                Swal.fire('Bienvenido', '', 'success');
                            }
                        });
                    }
                });
            } else {
                btnLogin.innerText = 'Login';
                btnLogin.classList.replace('btn-danger', 'btn-outline-info');
            }
        });
    }
});