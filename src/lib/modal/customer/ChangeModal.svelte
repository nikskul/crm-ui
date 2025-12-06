<script lang="ts">
    import Modal from '$lib/modal/Modal.svelte'
    import type { Customer } from '$lib/customer/CustomerType'
    import { customerApi } from '$lib/customer/NewCustomerAPI';
    import { Toast, createToaster} from "@skeletonlabs/skeleton-svelte";

    const toaster = createToaster({
        placement: 'bottom-end',
    });

    let { update }: { update: Function } = $props()

    let modal: Modal
    let customer: Customer | null = $state(null)

    let inputName: string | null = $state(null)
    let inputPhone: string | null = $state(null)

    export function open(pCustomer: Customer) {
        customer = pCustomer
        inputName = customer.fullName
        inputPhone = customer.phone
        modal.open()
    }

    export function close() {
        inputName = null
        inputPhone = null
        modal.close()
    }

    async function handleSubmit() {
        let response = await customerApi.update({
            id: customer!.id,
            fullName: inputName!,
            phone: inputPhone!,
        });

        if (response.status !== "OK") {
            toaster.error({
                title: "Не удалось сохранить клиента",
                description: response.message
            })
        } else {
            toaster.success({
                title: "Клиент сохранен"
            })
        }

        close()
        await update()
    }
</script>

<Modal bind:this={modal} title="Изменить данные о клиенте">
    <div class="form grid gap-2">
        <input value={customer?.id} name="id" class="hidden">
        <label class="label">
            <span class="label-text">Имя:</span>
            <input bind:value={inputName}
                   name="fullName"
                   class="input" placeholder="Имя"/>
        </label>
        <label class="label">
            <span class="label-text">Телефон:</span>
            <input bind:value={inputPhone}
                   name="fullName"
                   class="input" placeholder="Имя"/>
        </label>
        <div class="grid gap-2 grid-cols-4 mt-4 grid-flow-dense justify-center">
            <button type="button" onclick={close}
                    class="
                    btn preset-filled h-fit px-4 py-1 font-bold
                    -col-end-2">
                Отменить
            </button>
            <button disabled={!inputName || inputName.length <= 0}
                    onclick={handleSubmit}
                    class="
                    btn preset-filled h-fit px-4 py-1 font-bold
                    -col-end-1">
                Принять
            </button>
        </div>
    </div>
</Modal>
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