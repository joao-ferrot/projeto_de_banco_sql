const API = "http://localhost:3000/alunos";
async function carregarAlunos() {
    const res = await fetch(API);
    const alunos = await res.json();

    

    const tabela =document.getElementById("tabela");

    tabela.innerHTML="";

    alunos.forEach(a =>{
        tabela.innerHTML+=`
        <tr>
            <td>${a.id}</td>
            <td>${a.nome}</td>
            <td>${a.email}</td>
            <td>${a.idade}</td>
            <td>
                <button onclick="editarAluno(${a.id}, '${a.nome}', '${a.email}', ${a.idade})">editar</button>
                <button onclick="deletarAluno(${a.id})">Deletar</button>
            </td>
        </tr>`;
    });
    }
    
    // Função para editar aluno
    function editarAluno(id, nome, email, idade) {
        document.getElementById("id").value = id;
        document.getElementById("nome").value = nome;
        document.getElementById("email").value = email;
        document.getElementById("idade").value = idade;
    }
    
    // Função para deletar aluno
    async function deletarAluno(id) {
        await fetch(`${API}/${id}`, {
        method: "DELETE"
    });
    carregarAlunos();



document.getElementById("form").onsubmit=async (e)=>{
    e.preventDefault();

    const id=document.getElementById("id").value;
    const aluno={nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        idade: parseInt(document.getElementById("idade").value)
    }
};
if (id) {
    // Editar aluno existente
    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aluno)
    });
} else {
    // Adicionar novo aluno
    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aluno)
    });
}

carregarAlunos();
document.getElementById("form").reset();
};

// Carregar alunos ao iniciar
carregarAlunos();
