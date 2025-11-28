<script lang="ts">
    import Modal from '$lib/modal/Modal.svelte';
    import { CustomerAPI } from '$lib/customer/CustomerAPI';
    import { deserialize } from '$app/forms';

    let {id, oldName, update} = $props();
    let modal: Modal;

    let newName: string = $state('');

    export function open() {
        modal.open();
    }

    export function close() {
        newName = ''
        modal.close();
    }

    async function handleSubmit() {
        let body = JSON.stringify({
            id: id,
            fullName: newName
        });
        let response = await fetch(
            CustomerAPI.changeName,
            {
                method: "PATCH",
                body: body,
                headers: {
                    "Content-Type": "application/json; charset=UTF-8",
                }
            }
        );

        const result = deserialize(await response.text());
        close()
        await update()
    }
</script>

<Modal bind:this={modal} title="Сменить имя">
    <div class="form grid gap-2">
        <label class="label">
            <span class="label-text">Сменить "{oldName}" на:</span>
            <input bind:value={newName}
                   name="fullName"
                   class="input" placeholder="Имя"/>
        </label>
        <input value={id} name="id" class="hidden">
        <div class="grid gap-2 grid-cols-4 mt-4 grid-flow-dense justify-center">
            <button type="button" onclick={close}
                    class="
                    btn preset-filled-primary-500 h-fit px-4 py-1 font-bold
                    -col-end-2">
                Отменить
            </button>
            <button disabled={newName.length <= 0}
                    onclick={handleSubmit}
                    class="
                    btn preset-filled-primary-500 h-fit px-4 py-1 font-bold
                    -col-end-1">
                Принять
            </button>
        </div>
    </div>
</Modal>