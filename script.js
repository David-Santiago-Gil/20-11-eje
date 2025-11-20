document.addEventListener("DOMContentLoaded", function() {
    
    // ===============================================
    // Lógica del MODAL (Galería de Perfiles en index.html)
    // ===============================================
    
    const openModalBtn = document.querySelector(".btn-open"); 
    const modal = document.querySelector(".modal-gallery");
    const overlay = document.querySelector(".overlay");
    const closeModalBtn = document.querySelector(".btn-close"); 
    
    
    const openModal = function () {
        if (modal && overlay) {
            // El contenido ya está en el HTML, solo quitamos 'hidden'
            modal.classList.remove("hidden"); 
            overlay.classList.remove("hidden"); 
        }
    };

    const closeModal = function () {
        if (modal && overlay) {
            modal.classList.add("hidden"); 
            overlay.classList.add("hidden"); 
        }
    };
    
    // Event Listeners para el Modal
    if (openModalBtn) {
        openModalBtn.addEventListener("click", openModal);
        
        if (modal) {
            closeModalBtn.addEventListener("click", closeModal);
            overlay.addEventListener("click", closeModal);
            
            document.addEventListener("keydown", function (e) {
                if (e.key === "Escape" && !modal.classList.contains("hidden")) {
                    closeModal(); 
                }
            });
        }
    }


    // ==================================================
    // Lógica de VALIDACIÓN DEL FORMULARIO (contactanos.html)
    // ==================================================
    
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        const inputNombre = document.getElementById('nombre');
        const inputEmail = document.getElementById('email');
        const inputMensaje = document.getElementById('mensaje'); 
        const btnLimpiar = document.getElementById("btnLimpiar");
        const errorNombre = document.getElementById('error-nombre'); 
        const errorEmail = document.getElementById('error-email');
        const errorMensaje = document.getElementById('error-mensaje');
        
        const validarEmail = (email) => {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(String(email).toLowerCase());
        };

        const validarCampos = () => {
            let esValido = true;
            
            errorNombre.textContent = '';
            errorEmail.textContent = '';
            errorMensaje.textContent = '';

            if (inputNombre.value.trim() === '') {
                errorNombre.textContent = 'El nombre del operador es obligatorio.';
                esValido = false;
            }

            if (inputEmail.value.trim() === '') {
                errorEmail.textContent = 'El email de contacto es obligatorio.';
                esValido = false;
            } else if (!validarEmail(inputEmail.value.trim())) {
                errorEmail.textContent = 'El formato del email no es válido (ej: usuario@dominio.com).';
                esValido = false;
            }

            if (inputMensaje.value.trim() === '') {
                errorMensaje.textContent = 'Debe ingresar el reporte o consulta.';
                esValido = false;
            } else if (inputMensaje.value.trim().length < 10) {
                 errorMensaje.textContent = 'El mensaje debe tener al menos 10 caracteres.';
                 esValido = false;
            }

            return esValido;
        };

        contactForm.addEventListener("submit", function(e) {
            e.preventDefault(); 
            const valido = validarCampos();
            
            if (valido) {
                alert("✅ ¡MENSAJE ENVIADO! Su reporte ha sido transmitido con éxito, Operador.");
                contactForm.reset(); 
            } else {
                alert("🚨 ¡ALERTA! El formulario contiene errores. Revise los campos marcados.");
            }
        });

        btnLimpiar.addEventListener("click", function() {
            contactForm.reset(); 
            errorNombre.textContent = '';
            errorEmail.textContent = '';
            errorMensaje.textContent = '';
            alert("🧹 ¡BASE LIMPIA! Los campos han sido borrados.");
        });
    }
});