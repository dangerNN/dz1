let x = +prompt('Введить трёхзначное число ');
q = Math.floor(x / 100);
w = Math.floor((x % 100) / 10);
e = x % 10;
switch (true) {
    case (q==w):
        alert('Первая и вторая цифры равны');
        break;
    case (q==e):
        alert('Первая и третья цифры равны');
        break;
    case (w==e):
        alert('Вторая и третья цифры равны');
        break;
    default:
        alert('Все цифры разные');
}
