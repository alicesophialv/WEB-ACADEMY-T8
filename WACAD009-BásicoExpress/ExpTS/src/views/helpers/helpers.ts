interface Technology {
    name: string;
    type: string;
    poweredByNodejs: boolean;
}

function printTechnologies(technologies: Technology[]) {
    return `<ul>${technologies.filter(t => t.poweredByNodejs).map(t => `<li>${t.name} - ${t.type}</li>`).join("")}</ul>`}

export default { printTechnologies };