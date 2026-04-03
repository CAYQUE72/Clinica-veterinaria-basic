const form = document.getElementById("form-agendamento");
const checkboxes = document.querySelectorAll(".servicos-checkbox input");
const totalValor = document.getElementById("totalValor");

let total = 0;

// Calcular total automaticamente
checkboxes.forEach(box => {
    box.addEventListener("change", () => {
        total = 0;

        checkboxes.forEach(item => {
            if (item.checked) {
                total += parseFloat(item.value);
            }
        });

        totalValor.innerText = "Total: R$ " + total;
    });
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (total === 0) {
        alert("Selecione pelo menos um serviço.");
        return;
    }

    const servicosSelecionados = [];

    checkboxes.forEach(item => {
        if (item.checked) {
            servicosSelecionados.push(item.dataset.nome);
        }
    });

    const agendamento = {
        tutor: document.getElementById("tutor").value,
        animal: document.getElementById("animal").value,
        especie: document.getElementById("especie").value,
        sexo: document.getElementById("sexo").value,
        idade: document.getElementById("idade").value,
        telefone: document.getElementById("telefone").value,
        servicos: servicosSelecionados,
        total: total,
        data: document.getElementById("data").value,
        hora: document.getElementById("hora").value
    };

    let lista = JSON.parse(localStorage.getItem("agendamentos")) || [];
    lista.push(agendamento);
    localStorage.setItem("agendamentos", JSON.stringify(lista));

    const confirmar = confirm("Total a pagar: R$ " + total + "\nDeseja confirmar o pagamento?");

    if (confirmar) {
        alert("Pagamento aprovado! ✅ Agendamento confirmado.");
        form.reset();
        total = 0;
        totalValor.innerText = "Total: R$ 0";
    } else {
        alert("Pagamento cancelado ❌");
    }
});

const horaInput = document.getElementById("hora");

horaInput.addEventListener("input", function () {
    const hora = horaInput.value;

    if (hora < "07:00" || hora > "20:00") {
        horaInput.setCustomValidity("O horário deve estar entre 07:00 e 20:00.");
    } else {
        horaInput.setCustomValidity("");
    }
});