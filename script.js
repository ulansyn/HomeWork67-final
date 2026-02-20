let btn = document.querySelector('#add-item-btn');
btn.onclick = function () {
    let item = document.createElement('div');
    item.className = 'notification';

    item.innerHTML = `
        <span>Новое уведомление!</span>
        <button class="close-btn">Закрыть</button>
    `;

    document.body.append(item);

    let btnClose = item.querySelector('.close-btn');
    btnClose.onclick = function () {
        item.remove();
    };

    setTimeout(function () {
        item.remove();
    }, 5000);
};