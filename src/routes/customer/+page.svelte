<script lang="ts">
    import { currencyFormat, phoneFormat } from "$lib/utils/util.js";
    import { getCustomers } from '$lib/customer/CustomerAPI';
    import { CustomerSearchParams } from '$lib/customer/CustomerType';

    let promise = $state(getCustomers(new CustomerSearchParams()));

    let defaultForm = {
        name: '' as any | undefined,
        phone: '',
        spent: undefined as number | undefined
    };
    let formData = $state({...defaultForm});
    const handleSubmit = async () => {
        let name = formData.name.length < 1 ? undefined : formData.name;
        let phone = formData.phone.length < 1
            ? undefined
            : formData.phone.replace(/[()\s-]/g, '');
        let spent = formData.spent;
        promise = getCustomers({
            filter: {
                name: name,
                phone: phone,
                spent: spent
            },
            key: 0,
            limit: 10,
            sorting: {}
        })
    }
    const reset = () => {
        formData = {...defaultForm}
    }
</script>

<div class="container">
    <h1>Список клиентов</h1>
    <div class="flex">
        <div class="flex-item">
            <form onsubmit={handleSubmit} class="filter-form">
                <div class="form-label">Фильтры</div>
                <div class="input-container input-full-name">
                    <label for="full-name">Поиск по имени:</label>
                    <input bind:value={formData.name} id="full-name"
                           name="full-name"
                           alt="Строка поиска по имени"/>
                </div>
                <div class="input-container input-phone">
                    <label for="phone">Телефон: </label>
                    <input bind:value={formData.phone} id="phone" name="phone"
                           alt="Фильтр по телефону"/>
                </div>
                <div class="input-container input-spent">
                    <label for="spent">Сумма покупок = </label>
                    <input bind:value={formData.spent} id="spent" name="spent"
                           alt="Фильтр суммы покупок"/>
                </div>
                <div class="form-btn">
                    <button onclick={reset} type="button">Сбросить</button>
                    <button type="submit">Поиск</button>
                </div>

            </form>
        </div>
        <div class="flex-item">
            <table class="table">
                <thead>
                <tr>
                    <th>Клиент</th>
                    <th>Телефон</th>
                    <th>Сумма покупок</th>
                    <th style="width: 120px">Изменить</th>
                </tr>
                </thead>
                <tbody>
                {#await promise }
                    <tr>
                        <td style="text-align: center" colspan="4">Загрузка...
                        </td>
                    </tr>
                {:then data}
                    {#each data as customer}
                        <tr>
                            <td>{customer.fullName}</td>
                            <td>{phoneFormat(customer.phone)}</td>
                            <td>{currencyFormat.format(customer.spent)} руб.
                            </td>
                            <td class="flex">
                                <button class="mb-xs">Имя</button>
                                <button class="mb-xs">Телефон</button>
                                <button>+ Покупка</button>
                            </td>
                        </tr>
                    {/each}
                {/await}
                </tbody>
            </table>
        </div>
    </div>
</div>

<style>

    .mb-xs {
        margin-bottom: .2rem;
    }

    .flex {
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
    }

    .flex-item {
        margin-bottom: 2em;
    }

    .filter-form {
        width: fit-content;
        display: grid;
        grid-gap: 1rem;
        grid-template-columns: repeat(2, auto);

        border: 1px dashed;
        padding: 1em;

        button {
            font-size: inherit;
            padding: .2rem .5rem;
        }

        .form-label {
            grid-column: span 2;
            text-align: center;
            font-size: inherit;
            font-weight: bold;
        }

        .form-btn {
            width: fit-content;
            grid-column: span 2;
            justify-self: end;
        }

    }

    .table {
        min-width: 1080px;
        width: fit-content;
        border-spacing: 0;
        overflow: scroll;
    }

    th {
        text-align: left;
        padding: 1rem;
        background-color: rgba(100, 100, 250);
        color: #fff;
    }

    th:nth-child(2n) {
        background-color: rgba(0, 0, 128);
    }

    tr {
        background-color: white;
    }

    tr:hover {
        background-color: rgba(0, 0, 0, .25);
    }

    td {
        padding: 1rem;
        border-bottom: 1px solid;
        border-color: rgba(25, 25, 25, .25);
    }

</style>