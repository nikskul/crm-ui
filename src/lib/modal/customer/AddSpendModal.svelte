<script lang="ts">
    import Modal from '$lib/modal/Modal.svelte'
    import type { Customer } from '$lib/customer/CustomerType'
    import { customerApi } from '$lib/customer/NewCustomerAPI';

    let {update}: { update: Function } = $props()

    let modal: Modal
    let customer: Customer | null = $state(null)

    let inputValue: number = $state(0)

    export function open(pCustomer: Customer) {
        customer = pCustomer
        modal.open()
    }

    export function close() {
        inputValue = 0
        valid = false;
        modal.close()
    }

    async function handleSubmit() {
        let response = await customerApi.addSpend({
            customerId: customer!.id,
            spend: inputValue!
        });

        if (response.status != "OK") {
            alert("Не удалось изменить!"
                + "\nСтатус: " + response.status
                + "\nДетали: " + response.message
            )
        }
        close()
        await update()
    }

    const min = 0.01
    let valid = $state(false)
    function validate() {
        if (!inputValue || inputValue < min) {
            inputValue = 0
            valid = false
            return
        }
        valid = true
    }
</script>

<Modal bind:this={modal} title="Добавить значение к сумме трат">
    <div class="form grid gap-2">
        <div>
            <label class="label mb-2" for="value">
                <span class="label-text">Добавить "{customer?.fullName}" трат на сумму:</span>
            </label>
            <div class="input-group grid-cols-[auto_auto_auto_1fr_auto_auto_auto] inset-ring-0">
                <button onclick={()=> {inputValue -= 1000}} type="button"
                        class="ig-cell btn rounded-none text-xs [:hover]:bg-primary-300-700">
                    -1000
                </button>
                <button onclick={()=> {inputValue -= 100}} type="button"
                        class="ig-cell btn rounded-none text-xs [:hover]:bg-primary-300-700">
                    -100
                </button>
                <button onclick={()=> {inputValue -= 50}} type="button"
                        class="ig-cell btn rounded-none text-xs [:hover]:bg-primary-300-700">
                    -50
                </button>

                <input bind:value={inputValue} min={min} oninput={validate}
                       step="1"
                       name="value" required type="number"
                       class="ig-input max-w-[150px]" placeholder="Значение"
                />

                <button onclick={()=> {inputValue += 50}} type="button"
                        class="ig-cell btn rounded-none text-xs [:hover]:bg-primary-300-700">
                    +50
                </button>
                <button onclick={()=> {inputValue += 100}} type="button"
                        class="ig-cell btn rounded-none text-xs [:hover]:bg-primary-300-700">
                    +100
                </button>
                <button onclick={()=> {inputValue += 1000}} type="button"
                        class="ig-cell btn rounded-none text-xs [:hover]:bg-primary-300-700">
                    +1000
                </button>
            </div>
            <input value={customer?.id} name="id" class="hidden">
        </div>
        <div class="grid gap-2 grid-cols-4 mt-4 grid-flow-dense justify-center">
            <button type="button" onclick={close}
                    class="
                    btn preset-filled h-fit px-4 py-1 font-bold
                    -col-end-2">
                Отменить
            </button>
            <button disabled={!valid}
                    onclick={handleSubmit}
                    class="
                    btn preset-filled h-fit px-4 py-1 font-bold
                    -col-end-1">
                Принять
            </button>
        </div>
    </div>
</Modal>