document.addEventListener('DOMContentLoaded', () => {
    const dogEntity = document.getElementById('dogEntity');
    const catEntity = document.getElementById('catEntity');
    const markerDog = document.getElementById('markerDog');
    const markerCat = document.getElementById('markerCat');
    const counterDisplay = document.getElementById('counter');
    let counter = 0;
    const downloadBtnDog = document.getElementById('downloadDog');
    const downloadBtnCat = document.getElementById('downloadCat');

    markerDog.addEventListener('markerFound', () => {
        counter++;
        counterDisplay.textContent = counter;
        dogEntity.setAttribute('visible', 'true');
    });

    markerDog.addEventListener('markerLost', () => {
        dogEntity.setAttribute('visible', 'false');
    });

    markerCat.addEventListener('markerFound', () => {
        counter++;
        counterDisplay.textContent = counter;
        catEntity.setAttribute('visible', 'true');
    });

    markerCat.addEventListener('markerLost', () => {
        catEntity.setAttribute('visible', 'false');
    });

    downloadBtnDog.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = 'assets/makers/pattern-perro.png';
        link.download = 'marcador-perro.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    downloadBtnCat.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = 'assets/makers/pattern-gato.png';
        link.download = 'marcador-gato.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
});
