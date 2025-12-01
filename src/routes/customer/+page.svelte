<script module>
    const PAGE_SIZE = 10
</script>

<script lang="ts">
    import { currencyFormat, phoneFormat } from "$lib/utils/util.js"
    import { Customer, CustomerSearchParams } from '$lib/customer/CustomerType'
    import ChangeNameModal from '$lib/modal/customer/ChangeNameModal.svelte'
    import { customerApi } from '$lib/customer/NewCustomerAPI';
    import AddSpendModal from '$lib/modal/customer/AddSpendModal.svelte';
    import { Progress } from '@skeletonlabs/skeleton-svelte';
    import type { PageProps } from './$types'

    type FormData = {
        name?: string
        phone?: string
        spent?: number
    }
    const defaultForm: FormData = {}

    let {data}: PageProps = $props();
    let prevKeys: number[] = $state([0]);
    let loading = $state(false);
    let currentKey = $state(0);
    let formData = $state({...defaultForm})
    let customerList: Customer[] = $state(data.customerList)
    let nextPageHasElements = $state(data.nextPageHaveElements)
    let searchParams: CustomerSearchParams = $derived({
        filter: {
            name: formData.name ? formData.name : undefined,
            phone: formData.phone ? formData.phone.replace(/[()\s-]/g, '') : undefined,
            spent: formData.spent
        },
        key: currentKey,
        limit: PAGE_SIZE,
        sorting: {
            "id": "ASC"
        }
    });

    const updateCustomerList = async () => {
        loading = true
        customerList = await customerApi.findAll(searchParams)
        await checkNextPage()
        loading = false
    }

    function getLastCustomer() {
        return customerList[customerList.length - 1];
    }

    const checkNextPage = async () => {
        let params = {
            filter: searchParams.filter,
            key: getLastCustomer().id,
            limit: searchParams.limit,
            sorting: searchParams.sorting,
        }
        let nextPage = await customerApi.findAll(params)
        nextPageHasElements = nextPage && nextPage.length > 0
    }

    const handleSubmit = async () => {
        loading = true
        prevKeys = [0]
        currentKey = 0
        await updateCustomerList()
        loading = false
    }

    const reset = () => {
        formData = {...defaultForm}
    }

    let nameModal: ChangeNameModal;
    const openNameModal = (customer: Customer) => {
        nameModal.open(customer)
    }

    let spendModal: AddSpendModal;
    const openSpendModal = (customer: Customer) => {
        spendModal.open(customer)
    }
</script>

<div class="max-w-[960px] w-full m-auto">
    <h1 class="h1">Список клиентов</h1>
    <div class="flex flex-col h-full items-center gap-2">
        <div class="w-full mt-8 mb-8">
            <form onsubmit={handleSubmit}
                  class="grid p-8 rounded-xl bg-surface-100-900 border-radius">
                <div class="h5 text-center mb-4">Фильтры</div>
                <div class="grid gap-4 grid-cols-2">
                    <label class="label">
                        <span class="label-text">Поиск по имени:</span>
                        <input bind:value={formData.name} class="input border-2"
                               type="text" name="filterName"
                               alt="Строка поиска по имени"/>
                    </label>
                    <label class="label">
                        <span class="label-text">Телефон:</span>
                        <input bind:value={formData.phone}
                               class="input border-2"
                               type="tel" name="filterPhone"
                               alt="Фильтр по телефону"/>
                    </label>
                    <label class="label">
                        <span class="label-text">Сумма покупок:</span>
                        <input bind:value={formData.spent}
                               class="input border-2" step="0.01"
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
                    <th class="text-center!">№</th>
                    <th class="text-center!">Изменить</th>
                    <th>Клиент</th>
                    <th>Телефон</th>
                    <th>Сумма покупок</th>
                </tr>
                </thead>
                <tbody class="[&>tr]:hover:preset-tonal-primary">
                {#if loading}
                    <tr>
                        <td colspan="5">
                            <Progress class="items-center" value={null}>
                                <Progress.Circle>
                                    <Progress.CircleTrack />
                                    <Progress.CircleRange />
                                </Progress.Circle>
                                <Progress.ValueText />
                            </Progress>
                        </td>
                    </tr>
                {:else if customerList.length === 0}
                    <tr>
                        <td style="text-align: center" colspan="5">
                            Пусто
                        </td>
                    </tr>
                {:else  }
                    {#each customerList as customer, i (customer.id)}
                        <tr>
                            <td class="text-center!">{(i + 1) + (PAGE_SIZE * (prevKeys.length - 1))}</td>
                            <td class="grid grid-rows-3 gap-0.5 [&>button]:text-xs">
                                <button onclick={() => { openNameModal(customer) }}
                                        class="btn preset-filled">
                                    Имя
                                </button>
                                <button onclick={() => {
                                }} class="btn preset-filled">Телефон
                                </button>
                                <button onclick={() => { openSpendModal(customer) }}
                                        class="btn preset-filled">
                                    + Покупка
                                </button>
                            </td>
                            <td>{customer.fullName}</td>
                            <td>{phoneFormat(customer.phone)}</td>
                            <td>{currencyFormat.format(customer.spent)} руб.
                            </td>
                        </tr>
                    {/each}
                {/if}
                </tbody>
            </table>
        </div>
        <div class="grid grid-cols-[auto_1fr_auto_auto] gap-1">
            <button onclick={() => {
                if (prevKeys.length > 1) {
                    prevKeys.pop();
                }
                currentKey = prevKeys[prevKeys.length-1]
                updateCustomerList()
            }} disabled={loading || prevKeys.length === 1} class="btn preset-filled"
            >
                Назад
            </button>
            <span class="content-center px-3 py-1 preset-outlined rounded">— {prevKeys.length}
                —</span>
            <button onclick={() => {
                let lastCustomerId = getLastCustomer().id
                prevKeys = [...prevKeys, lastCustomerId]
                currentKey = lastCustomerId
                updateCustomerList()
            }} disabled={loading || !nextPageHasElements} class="btn preset-filled"
            >
                Дальше
            </button>
        </div>
    </div>
</div>

<!-- Modals — unmounted by default -->
<ChangeNameModal bind:this={nameModal} update={updateCustomerList}/>
<AddSpendModal bind:this={spendModal} update={updateCustomerList}/>