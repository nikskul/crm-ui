<script lang="ts">
    import Modal from '$lib/modal/Modal.svelte'
    import type { Customer } from '$lib/customer/CustomerType'
    import { customerApi } from '$lib/customer/NewCustomerAPI';

    let {update}: { update: Function } = $props()

    let modal: Modal
    let customer: Customer | null = $state(null)

    let inputName: string | null = $state(null)

    export function open(pCustomer: Customer) {
        customer = pCustomer
        modal.open()
    }

    export function close() {
        inputName = null
        modal.close()
    }

    async function handleSubmit() {
        let response = await customerApi.changeName({
            id: customer!.id,
            fullName: inputName!
        });

        if (response.status != "OK") {
            alert("Не удалось изменить имя!"
                + "\nСтатус: " + response.status
                + "\nДетали: " + response.message
            )
        }

        close()
        await update()
    }
</script>

<Modal bind:this={modal} title="Сменить имя">
    <div class="form grid gap-2">
        <label class="label">
            <span class="label-text">Сменить "{customer?.fullName}" на:</span>
            <input bind:value={inputName}
                   name="fullName"
                   class="input" placeholder="Имя"/>
        </label>
        <input value={customer?.id} name="id" class="hidden">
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