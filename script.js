
const mockParticipantes = [
    {
        nome: "Diego Fernandes",
        email: "diego@rocketseat.com.br",
        data_inscricao: new Date(2024, 2, 22, 19, 20).toISOString(), 
        data_checkin: new Date(2024, 2, 25, 22, 0).toISOString() 
    },
    {
        nome: "Mayk Brito",
        email: "mayk@rocketseat.com.br",
        data_inscricao: new Date(2024, 2, 23, 10, 0).toISOString(), 
        data_checkin: null
    },
    {
        nome: "Fulano de Tal",
        email: "fulano@exemplo.com",
        data_inscricao: new Date(2024, 1, 10, 15, 30).toISOString(), 
        data_checkin: new Date(2024, 2, 26, 14, 45).toISOString() 
    },
    {
        nome: "Ciclana da Silva",
        email: "ciclana@exemplo.com",
        data_inscricao: new Date(2024, 2, 20, 8, 0).toISOString(), 
        data_checkin: null
    }
];

const getParticipantes = () => {
    const participantesString = localStorage.getItem('participantes');
    if (participantesString) {
        return JSON.parse(participantesString);
    }
    return mockParticipantes;
};

const saveParticipantes = (participantes) => {
    localStorage.setItem('participantes', JSON.stringify(participantes));
};

let participantes = getParticipantes();

const criarNovoParticipante = (participante) => {
    const dataInscricao = dayjs(participante.data_inscricao).fromNow();

    let dataCheckin = `
        <button
            data-email="${participante.email}"
            onclick="fazerCheckin(event)"
        >
            Confirmar Check-in
        </button>
    `;

    if (participante.data_checkin) {
        dataCheckin = dayjs(participante.data_checkin).fromNow();
    }

    return `
        <tr>
            <td>
                <strong>${participante.nome}</strong>
                <br>
                <small>${participante.email}</small>
            </td>
            <td>${dataInscricao}</td>
            <td>${dataCheckin}</td>
        </tr>
    `;
};

const atualizarLista = (participantes) => {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = participantes.map(criarNovoParticipante).join("");
};

const fazerCheckin = (event) => {
    const email = event.target.dataset.email;
    const participante = participantes.find(p => p.email === email);

    if (participante.data_checkin) {
        alert("Check-in já realizado!");
        return;
    }

    const confirmacao = confirm(`Deseja confirmar o check-in de ${participante.nome}?`);
    if (confirmacao) {
        participante.data_checkin = new Date().toISOString();
        saveParticipantes(participantes); 
        atualizarLista(participantes);
    }
};

const form = document.querySelector('#form-inscricao');
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;

    const participanteExistente = participantes.find(p => p.email === email);
    if (participanteExistente) {
        alert("Este e-mail já está cadastrado!");
        return;
    }

    const novoParticipante = {
        nome: nome,
        email: email,
        data_inscricao: new Date().toISOString(), 
        data_checkin: null
    };

    participantes.unshift(novoParticipante); 
    saveParticipantes(participantes); 
    atualizarLista(participantes);

    // Limpar o formulário
    form.reset();
});

atualizarLista(participantes);
