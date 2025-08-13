
let category_field = document.getElementById('category');
let container = document.getElementById('container');
let category;

let lastIdContainer = document.getElementById('lastID');
lastIdContainer.innerText = `Last ID was: ${localStorage.getItem("lastID")}`;

let id_field = document.getElementById('puzzle-id');
let fen_field = document.getElementById('puzzle-fen');
let solution_field = document.getElementById('puzzle-solution');
let solution2_field = document.getElementById('puzzle-solution2');
let solution3_field = document.getElementById('puzzle-solution3');
let color_field = document.getElementById('color');
let hint_field = document.getElementById('puzzle-hint');
let json_field = document.getElementById('json');
let mate2_moves = document.getElementById('mate2-moves');

document.getElementById('continue-button').addEventListener('click', () => {
    let category_value = category_field.value;

    switch (category_value) {
        case '---':
            alert("Please select a category");
            break;

        case 'Mate in 1':
            category = 'mi1';
            mate2_moves.style.display = 'none';
            container.style.display = 'flex';
            break;

        case 'Mate in 2':
            category = 'mi2';
            mate2_moves.style.display = 'flex';
            container.style.display = 'flex';
            break;

        case 'Material win':
            category = 'matwin';
            mate2_moves.style.display = 'flex';
            container.style.display = 'flex';
            break;

        default:
            return;
    }
});

function convertToJson() {
    let id = id_field.value.trim();
    let fen = fen_field.value.trim();
    let solution = solution_field.value.trim();
    let solution2 = solution2_field.value.trim();
    let solution3 = solution3_field.value.trim();
    let color = color_field.value.trim();
    let hint = hint_field.value.trim();

    let solutionArray = [solution];
    if (category === 'mi2') {
        if (solution2) solutionArray.push(solution2);
        if (solution3) solutionArray.push(solution3);
    }

    const result = `CATEGORY: ${category.toUpperCase()}\n\n{ "id": ${id}, "fen": "${fen}", "solution": ["${solutionArray.join('", "')}"], "color": "${color}", "hint": "${hint}" },`;

    json_field.innerText = result;

    localStorage.setItem("lastID", id);
    lastIdContainer.innerText = `Last ID was: ${localStorage.getItem("lastID")}`;
}

function copyJson() {
    const text = json_field.innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert("JSON Copied to clipboard!");
    }).catch(error => {
        alert("Copy failed: " + error);
    });
}

document.getElementById('convert-button').addEventListener('click', convertToJson);
document.getElementById('copy-button').addEventListener('click', copyJson);
