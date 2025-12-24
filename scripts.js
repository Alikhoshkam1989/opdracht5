console.log("JavaScript werkt!");

const departments = {
    sales: {
        description: "Sales is een uitdagende afdeling om te werken.",
        employees: 12,
        roles: [
            { title: "Sales Representative", description: "Verkoopt producten aan klanten." },
            { title: "Verkoopmanager", description: "Stuurt het sales team aan." },
        ],
    },

    marketing: {
        description: "Marketing is een leuke afdeling om te werken.",
        employees: 8,
        roles: [
            { title: "Marketing medewerker", description: "Maakt marketingcampagnes." },
            { title: "Marketingmanager", description: "Bepaalt marketingstrategie." },
        ],
    },

    "customer-service": {
        description: "Customer Service helpt klanten.",
        employees: "unknown", // let op: dit is expres "raar" in de opdracht
        roles: [{ title: "Support medewerker", description: "Helpt klanten met vragen." }],
    },
};


console.log(`De afdeling Sales heeft ${departments.sales.employees} medewerkers`);

console.log(`Marketing is een leuke afdeling om te werken. ${departments.marketing.description}`);

console.log(
    `De afdeling Customer Service heeft ${departments["customer-service"].employees} medewerkers`
);

console.log(
    `Sales is een uitdagende afdeling om te werken als Verkoopmanager. ${departments.sales.roles[1].description}`
);


const departmentChoice = prompt(
    "Over welke afdeling wil je meer informatie? Kies uit: marketing / sales / customer-service"
)?.toLowerCase();

const errorEl = document.getElementById("error-message");
const roleTitleEl = document.getElementById("role-title");
const deptDescEl = document.getElementById("department-description");
const roleDescEl = document.getElementById("role-description");

function showError(message) {
    console.error(message);
    if (errorEl) errorEl.innerText = message;
}

function clearError() {
    if (errorEl) errorEl.innerText = "";
}

if (!departments[departmentChoice]) {
    showError("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
} else {
    clearError();

    const chosenDepartment = departments[departmentChoice];

    console.log(
        `${departmentChoice} is een leuke afdeling om te werken. Er werken op dit moment ${chosenDepartment.employees} medewerkers.`
    );

    const roleText = chosenDepartment.roles
        .map((role, index) => `${index}: ${role.title}`)
        .join("\n");

    const roleChoice = prompt(
        `Je koos ${departmentChoice}. Over welke functie wil je meer weten?\n${roleText}`
    );

    if (!chosenDepartment.roles[roleChoice]) {
        showError("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
    } else {
        clearError();

        const chosenRole = chosenDepartment.roles[roleChoice];

        // =======================
        // OPDRACHT 5 – output naar HTML
        // =======================
        if (roleTitleEl) roleTitleEl.innerText = chosenRole.title;
        if (deptDescEl) deptDescEl.innerText = chosenDepartment.description;
        if (roleDescEl) roleDescEl.innerText = chosenRole.description;
    }
}
