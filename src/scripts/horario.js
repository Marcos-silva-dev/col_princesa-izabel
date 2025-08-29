function atualizarHorarios() {
            const atendente = document.getElementById('atendente').value;
            const horaSelect = document.getElementById('hora');
            horaSelect.innerHTML = ''; // Limpa as opções anteriores

            let horarios = [];

            // Define os horários disponíveis com base no atendente escolhido
            if (atendente === 'diretora') {
                horarios = ['08:30', '09:30', '10:30', '14:00', '15:00'];
            } else if (atendente === 'pedagoga') {
                horarios = ['08:00', '09:00', '10:00', '13:00', '16:00'];
            } else if (atendente === 'secretaria') {
                horarios = ['08:00', '09:00', '11:00', '13:00', '15:00'];
            }

            // Adiciona as opções de horário ao select
            horarios.forEach(function(horario) {
                const option = document.createElement('option');
                option.value = horario;
                option.textContent = horario;
                horaSelect.appendChild(option);
            });
        }