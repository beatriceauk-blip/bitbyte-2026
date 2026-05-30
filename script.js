function projectSelected() {
document.getElementById('defaultCanvas0').focus();

    const projectSelect = document.getElementById('projects');

    frameRate(60);

    keyPressedScript = function() {};

    if (projectSelect.value === 'bouncables') {
        setupScript = setupBouncables;
        drawScript = drawBouncables;

    } else if (projectSelect.value === 'flags') {
        setupScript = function() {};
        drawScript = drawFlags;
    } else if (projectSelect.value === 'snake') {
        frameRate(2);

        setupScript = setupSnake;
        drawScript = drawSnake;
        keyPressedScript = keyPressedSnake;
    }

    setupScript();
}



