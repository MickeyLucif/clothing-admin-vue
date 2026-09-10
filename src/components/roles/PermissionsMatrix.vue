<template>
  <div class="table-responsive">
    <table class="table table-hover table-sm align-middle permission-table mb-0">
      <caption class="visually-hidden">Права роли по разделам магазина</caption>
      <thead>
        <tr>
          <th scope="col">Раздел</th>
          <th scope="col" class="text-center">Просмотр</th>
          <th scope="col" class="text-center">Создание</th>
          <th scope="col" class="text-center">Изменение</th>
          <th scope="col" class="text-center">Удаление</th>
          <th scope="col" class="text-center">Экспорт</th>
        </tr>
        <tr class="table-light">
          <th scope="row" class="fw-normal text-body-secondary"><small>Выбрать все</small></th>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Просмотр: выбрать все" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Создание: выбрать все" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Изменение: выбрать все" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Удаление: выбрать все" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Экспорт: выбрать все" checked disabled />
          </td>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row" class="fw-normal">
            <div class="d-flex align-items-center gap-2 py-2">
              <span class="module-icon text-bg-primary" aria-hidden="true">П</span>
              <div>
                <div class="fw-semibold">Продукты</div>
                <small class="text-body-secondary">Ассортимент магазина</small>
              </div>
            </div>
          </th>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Продукты: Просмотр" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Продукты: Создание" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Продукты: Изменение" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Продукты: Удаление" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Продукты: Экспорт" checked disabled />
          </td>
        </tr>
        <tr>
          <th scope="row" class="fw-normal">
            <div class="d-flex align-items-center gap-2 py-2">
              <span class="module-icon text-bg-success" aria-hidden="true">К</span>
              <div>
                <div class="fw-semibold">Категории</div>
                <small class="text-body-secondary">Структура каталога</small>
              </div>
            </div>
          </th>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Категории: Просмотр" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Категории: Создание" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Категории: Изменение" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Категории: Удаление" checked disabled />
          </td>
          <td class="text-center">
            <span class="text-body-secondary" aria-label="Право недоступно">—</span>
          </td>
        </tr>
        <tr>
          <th scope="row" class="fw-normal">
            <div class="d-flex align-items-center gap-2 py-2">
              <span class="module-icon text-bg-warning" aria-hidden="true">З</span>
              <div>
                <div class="fw-semibold">Заказы</div>
                <small class="text-body-secondary">Продажи и обработка</small>
              </div>
            </div>
          </th>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Заказы: Просмотр" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Заказы: Создание" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Заказы: Изменение" checked disabled />
          </td>
          <td class="text-center">
            <span class="text-body-secondary" aria-label="Право недоступно">—</span>
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Заказы: Экспорт" checked disabled />
          </td>
        </tr>
        <tr>
          <th scope="row" class="fw-normal">
            <div class="d-flex align-items-center gap-2 py-2">
              <span class="module-icon text-bg-info" aria-hidden="true">У</span>
              <div>
                <div class="fw-semibold">Пользователи</div>
                <small class="text-body-secondary">Учетные записи</small>
              </div>
            </div>
          </th>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Пользователи: Просмотр" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Пользователи: Создание" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Пользователи: Изменение" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Пользователи: Удаление" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Пользователи: Экспорт" checked disabled />
          </td>
        </tr>
        <tr>
          <th scope="row" class="fw-normal">
            <div class="d-flex align-items-center gap-2 py-2">
              <span class="module-icon text-bg-danger" aria-hidden="true">Р</span>
              <div>
                <div class="fw-semibold">Роли и права</div>
                <small class="text-body-secondary">Управление доступом</small>
              </div>
            </div>
          </th>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Роли и права: Просмотр" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Роли и права: Создание" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Роли и права: Изменение" checked disabled />
          </td>
          <td class="text-center">
            <input type="checkbox" class="form-check-input" aria-label="Роли и права: Удаление" checked disabled />
          </td>
          <td class="text-center">
            <span class="text-body-secondary" aria-label="Право недоступно">—</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.permission-table { min-width: 620px; }
.permission-table td, .permission-table th { padding: 12px 8px; }
.permission-table th:first-child { min-width: 200px; }
.module-icon { display: grid; place-items: center; width: 34px; height: 34px; flex-shrink: 0; border-radius: 6px; font-weight: 600; }
.form-check-input { cursor: pointer; }
.form-check-input:disabled { cursor: default; }
</style>
