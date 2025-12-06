<script lang="ts">
    import { customerApi } from '$lib/customer/NewCustomerAPI';
    import { CustomerCreateRequest } from '$lib/customer/CustomerType';
    import { createToaster, Toast } from '@skeletonlabs/skeleton-svelte';

    const toaster = createToaster({
        placement: 'bottom-end',
    });

    let fullName = $state('')
    let phone = $state('')
    let spent = $state(0)

    const handleSubmit = async () => {
        let customer: CustomerCreateRequest = {
            fullName: fullName,
            phone: phone,
            spent: spent
        };

        const res = await customerApi.create(customer);

        if (res.status !== "OK") {
            toaster.error({
                title: "Не удалось сохранить клиента",
                description: res.message
            })
            return
        }

        toaster.success({
            title: "Клиент сохранен"
        })
    }
</script>

<div class="max-w-[960px] w-full m-auto">
    <div class="w-full border-b-4">
        <h1 class="h1 py-4">Добавление клиента</h1>
    </div>

    <div class="w-full p-8">
        <form onsubmit={handleSubmit} class="form grid grid-cols-2 gap-x-4 gap-y-2">
            <label class="label">
                <span class="label-text">Имя <span class="text-red-500">*</span></span>
                <input required class="input" name="fullName" type="text"
                       placeholder="Имя" bind:value={fullName}/>
            </label>
            <label class="label">
                <span class="label-text">Телефон <span class="text-red-500">*</span></span>
                <input required class="input" name="phone" type="tel"
                       placeholder="Телефон" bind:value={phone}/>
            </label>
            <label class="label">
                <span class="label-text">Сумма трат <span class="text-red-500">*</span></span>
                <input required class="input" name="spent" type="number"
                       min="0" step="0.01"
                       placeholder="Сумма" bind:value={spent}/>
            </label>
            <div class="w-full flex flex-row justify-between col-span-2">
                <a href="/customer"
                   class=" w-fit btn px-2 py-1
                   preset-outlined [:hover]:preset-filled">
                    Назад
                </a>
                <button type="submit"
                        class=" w-fit btn px-2 py-1
                        preset-outlined [:hover]:preset-filled">
                    Сохранить
                </button>
            </div>
        </form>
    </div>
</div>
<Toast.Group {toaster}>
    {#snippet children(toast)}
        <Toast {toast}>
            <Toast.Message>
                <Toast.Title>{toast.title}</Toast.Title>
                <Toast.Description>{toast.description}</Toast.Description>
            </Toast.Message>
            <Toast.CloseTrigger />
        </Toast>
    {/snippet}
</Toast.Group>