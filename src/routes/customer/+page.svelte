<script lang="ts">
    import { currencyFormat, phoneFormat } from "$lib/utils/util.js";
    import { getCustomers } from '$lib/customer/CustomerAPI';
    import { Customer, CustomerSearchParams } from '$lib/customer/CustomerType';
    import Modal from '$lib/modal/Modal.svelte';
    import ChangeNameModal from '$lib/modal/customer/ChangeNameModal.svelte';
    import { onMount } from 'svelte';

    let promise: Promise<Customer[]> | undefined = $state();

    onMount(async () => {
        search()
    });

    function search() {
        promise = getCustomers(new CustomerSearchParams())
    }

    type FormData = {
        name?: string;
        phone?: string;
        spent?: number;
    }
    let defaultForm: FormData = {};
    let formData = $state({...defaultForm});
    const handleSubmit = async () => {
        let name = formData.name ? formData.name : undefined;
        let phone = formData.phone ? formData.phone.replace(/[()\s-]/g, '') : undefined;
        let spent = formData.spent;
        promise = getCustomers({
            filter: {
                name: name,
                phone: phone,
                spent: spent
            },
            key: 0,
            limit: 10,
            sorting: {
                "id": "ACK"
            }
        })
    }
    const reset = () => {
        formData = {...defaultForm}
    }

    let nameModal: ChangeNameModal;
    let nameModalProps: { id: Number, oldName: String } = $state({id: 0, oldName: ""})

    let phoneModal: Modal;
    let phoneModalProps: { oldPhone: String } = $state({oldPhone: ""})
</script>

{#snippet phoneSnippet(props: { oldPhone: String })}
    <p>Phone {props.oldPhone}</p>
{/snippet}

<div class="max-w-[960px] w-full m-auto">
    <h1 class="h1">Список клиентов</h1>
    <div class="flex flex-col h-full">
        <div class="mt-8 mb-8">
            <form onsubmit={handleSubmit}
                  class="grid p-8 rounded-xl bg-surface-900 border-radius">
                <div class="h5 text-center mb-4">Фильтры</div>
                <div class="grid gap-4 grid-cols-2">
                    <label class="label">
                        <span class="label-text">Поиск по имени:</span>
                        <input bind:value={formData.name} class="input"
                               type="text" name="filterName"
                               alt="Строка поиска по имени"/>
                    </label>
                    <label class="label">
                        <span class="label-text">Телефон:</span>
                        <input bind:value={formData.phone} class="input"
                               type="tel" name="filterPhone"
                               alt="Фильтр по телефону"/>
                    </label>
                    <label class="label">
                        <span class="label-text">Сумма покупок:</span>
                        <input bind:value={formData.spent} class="input"
                               type="number" name="filterSpent"
                               alt="Фильтр суммы покупок"/>
                    </label>
                </div>
                <div class="justify-self-end">
                    <button onclick={reset} type="button"
                            class="btn preset-filled">Сбросить
                    </button>
                    <button type="submit" class="btn preset-filled">Поиск
                    </button>
                </div>
            </form>
        </div>
        <div class="table-wrap">
            <table class="table caption-bottom">
                <thead>
                <tr>
                    <th>Клиент</th>
                    <th>Телефон</th>
                    <th>Сумма покупок</th>
                    <th class="text-center!">Изменить</th>
                </tr>
                </thead>
                <tbody class="[&>tr]:hover:preset-tonal-primary">
                {#await promise }
                    <tr>
                        <td style="text-align: center;" colspan="4">
                            Загрузка...
                        </td>
                    </tr>
                {:then data}
                    {#each data as customer (customer.id)}
                        <tr>
                            <td>{customer.fullName}</td>
                            <td>{phoneFormat(customer.phone)}</td>
                            <td>{currencyFormat.format(customer.spent)} руб.
                            </td>
                            <td class="grid grid-rows-3 gap-2 [&>button]:text-xs">
                                <button onclick={() => {
                                    nameModal.open()
                                    nameModalProps = {
                                        id: customer.id,
                                        oldName: customer.fullName
                                    }
                                }} class="btn preset-filled">Имя
                                </button>
                                <button onclick={() => {
                                    phoneModal.open()
                                    phoneModalProps = {oldPhone: customer.phone}
                                }} class="btn preset-filled">Телефон
                                </button>
                                <button class="btn preset-filled">+ Покупка
                                </button>
                            </td>
                        </tr>
                    {/each}
                {/await}
                </tbody>
            </table>
        </div>
    </div>
</div>

<ChangeNameModal bind:this={nameModal} update={search} {...nameModalProps}/>
<Modal bind:this={phoneModal} title="Сменить телефон">
    {@render phoneSnippet({...phoneModalProps })}
</Modal>