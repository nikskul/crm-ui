<script lang="ts">
    import type PageProps from './$types';

    let { data }: PageProps = $props();
</script>

<div class="container">
    <h1>Список клиентов</h1>
    <div>
        <form>
            Search: <input alt="Строка поиска"/>
        </form>
        <table>
            <thead>
            <tr>
                <th>Имя</th>
                <th>Телефон</th>
                <th>Сумма покупок</th>
                <th style="width: 120px"></th>
            </tr>
            </thead>
            <tbody>
            {#each data.customerList as customer}
                <tr>
                    <td>{customer.fullName}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.spent} руб.</td>
                    <td>
                        <button class="add">Add</button>
                        <button class="change">Change</button>
                    </td>
                </tr>
            {/each}
            </tbody>
        </table>
    </div>

</div>

<style>
    h1 {
        text-align: center;
    }

    table {
        min-width: 90%;
        margin: 0 auto;
        border-spacing: 0;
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

    td {
        padding: 1rem;
    }

    td {
        border-bottom: 1px solid;
        border-color: rgba(25, 25, 25, .25);
    }

</style>