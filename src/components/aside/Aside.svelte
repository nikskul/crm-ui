<script>
    import customerList from '$lib/assets/aside/customer-list.svg';
</script>

<div class="aside" style="display: flex; flex-direction: column">
    <a class="aside-item" href="/customer">
        <img alt="Список клиентов" src="{customerList}"/>
    </a>
</div>

<style>
    .aside {
        width: 5em;
        padding-top: 2em;
        margin-right: 1rem;
        background: rgb(249, 103, 67);
        box-shadow: .5rem 0 1rem rgba(0,0,0,0.1) ;
        border-radius: 0 .2rem .2rem 0;
    }

    .aside-item {
        padding: 1em 1rem 1em 1rem;
        background: rgb(249, 103, 67);
    }

    .aside-item:hover {
        background: rgba(0, 0, 0, 0.25);
    }
</style>