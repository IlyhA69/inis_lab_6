# Кадр — блог о кино (React Bootstrap)

Продолжение ЛР-5: интерфейс переведён на React Bootstrap. Главная страница с
лентой рецензий построена на сетке: 3 колонки на десктопе, 2 на планшете,
1 на телефоне.

## Запуск

Нужен Node.js 18 или новее.

```bash
npm install
npm run dev
```

Приложение откроется на <http://localhost:5173/>.

## Что заменено

| Было | Стало |
|---|---|
| свой `Button` | `Button` из React Bootstrap |
| карточка на CSS Modules | `Card`, `Card.Img`, `Card.Body`, `Card.Footer`, `Badge` |
| `textarea` комментария | `Form`, `Form.Control as="textarea"`, `Form.Text` |
| шапка | `Navbar`, `Nav`, `Container` |
| CSS Grid ленты | `Row xs={1} md={2} lg={3}` и `Col` |

Цвета блога заданы через переменные `--bs-*` в `src/styles/bootstrap-theme.css`.
