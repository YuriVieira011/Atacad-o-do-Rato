const ref = db.ref("cliente");

$("#telefone").mask("(00) 00000-0000");

let idcapturado = null;
$("#cancelar").hide();

$("#salvar").click(function () {
    let nome = $("#nome").val().toUpperCase();
    let email = $("#email").val().toLowerCase();
    let telefone = $("#telefone").val().toUpperCase();

    if (nome === "" || email === "" || telefone === "") {
        alert('Preencha todos os campos');
        return;
    }

    if (idcapturado) {//editar
        ref.child(idcapturado).update({ nome, email, telefone });
        cancelar();
    } else {//salvar
        ref.push({ nome, email, telefone });
    }

    limpar();
});

ref.on("value", dados_tabela => {
    $("#lista").empty();

    $("#lista").append(`
        <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th colspan="2">Opções</th>
        </tr>
        `);

    dados_tabela.forEach(registro => {
        let reg = registro.val();
        let id = registro.key;

        $("#lista").append(`
            <tr>
                <td>${id}</td>
                <td>${reg.nome}</td>
                <td>${reg.email}</td>
                 <td>${reg.telefone}</td>
                <td>
                    <button class="btn btn-outline-danger btn-sm" onclick="excluir('${id}')">
                        <i class="bi bi-trash3"></i>
                    </button>
                </td>
                <td>
                    <button class="btn btn-outline-warning btn-sm" onclick="editar('${id}','${reg.nome}','${reg.email}', '${reg.telefone}')">
                        <i class="bi bi-pen"></i>
                    </button>
                </td>
            </tr>
            `);
    });
});

function limpar() {
    $("#nome").val("");
    $("#email").val("");
     $("#telefone").val("");
    $("#nome").focus();
}

function editar(id, nome, email, telefone) {
    $("#nome").val(nome);
    $("#email").val(email);
     $("#telefone").val(telefone);

    idcapturado = id;

    $("#cancelar").show();

    $("#salvar")
        .text("Atualizar")
        .removeClass("btn-primary")
        .addClass("btn-success");

    $("#status"). text("Editando registro...");
}

function cancelar() {
    idcapturado = null;
    limpar();
    $("#status").text("");
    $("#salvar").text("Salvar").removeClass("btn-success").addClass("btn-primary");
     $("#cancelar").hide();
}

$("#cancelar").click(function(){
    cancelar();

});

function excluir(id) {
    if (confirm("Deseja excluir este cliente?")) {
        db.ref("cliente/" + id).remove();
    }
}
 