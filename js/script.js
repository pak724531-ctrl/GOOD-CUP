document.querySelectorAll('.comparison').forEach((comparison) => {
    const range = comparison.querySelector('.comparison-range');

    const updateComparison = () => {
        comparison.style.setProperty('--position', `${range.value}%`);
    };

    range.addEventListener('input', updateComparison);
    updateComparison();
});