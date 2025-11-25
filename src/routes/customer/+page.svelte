<script>
    let customerList = [
        {
            "fullName": "Иван",
            "phone": "+79008001020",
            "spent": 15000.00
        },
        {
            "fullName": "Наталья",
            "phone": "+79018001020",
            "spent": 511.11
        }, {
            "fullName": "Petr Petrovich",
            "phone": "+79028001020",
            "spent": 150.00
        }
    ]
</script>

<div class="container">
    <h1>Список клиентов</h1>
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
        {#each customerList as customer}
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

    .container {
        padding: 0 2em;
    }

</style>