document.addEventListener("DOMContentLoaded", () => {
    const createBtn = document.querySelector("#create button");

    if (!createBtn) return;

    createBtn.addEventListener("click", () => {
        Swal.fire({
            title: "Создание кампании",
            html: `
                <input id="campaign-name" class="swal2-input" placeholder="Название кампании">
                <input id="campaign-goal" type="number" class="swal2-input" placeholder="Цель (ETH)">
            `,
            showCancelButton: true,
            confirmButtonText: "Создать",
            cancelButtonText: "Отмена",
            background: "#f8f9fa",
            confirmButtonColor: "#667eea",
            cancelButtonColor: "#95a5a6",

            preConfirm: () => {
                const name = document.getElementById("campaign-name").value;
                const goal = document.getElementById("campaign-goal").value;

                if (!name || !goal || goal <= 0) {
                    Swal.showValidationMessage("Введите корректные данные");
                    return false;
                }

                return { name, goal };
            }   
        }).then(result => {
            if (!result.isConfirmed) return;

            const { name, goal } = result.value;
            Toastify({
                text: `Кампания "${name}" создана. Цель: ${goal} ETH`,
                duration: 4000,
                gravity: "top",
                position: "right",
                style: {
                    background: "linear-gradient(135deg, #34495e 0%, #667eea 100%)",
                    color: "#ffffff"
                }
            }).showToast();
        });
    });
});
