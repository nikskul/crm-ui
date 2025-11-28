<script lang="ts">
    import { XIcon } from '@lucide/svelte';

    let {children, title} = $props()

    let isOpen = $state(false);

    export function open() {
        isOpen = true
    }

    export function close() {
        isOpen = false
    }

    let openClass = ` w-full h-full bg-black/75 flex absolute top-0 left-0 m-auto`;
    let closedClass = "hidden";
</script>

<!-- the unmount option completely removes DOM nodes from the page -->
<div class={isOpen ? openClass : closedClass}>
    <div class=" rounded-xl bg-surface-950 min-w-[360px] min-h-[140px] w-fit h-fit m-auto shadow backdrop-blur-2xl">
        <div class="px-4 py-2 border-b-2 border-b-black flex items-center justify-between pv-2 ph-4 bg-surface-950 bg-blend-darken">
            <h4 class="h6">{title}</h4>
            <button class="p-1 btn bg-black [:hover]:bg-black/45"
                    onclick={close}>
                <XIcon strokeWidth={4} class="text-red-500"/>
            </button>
        </div>
        <div class="pt-4 pb-4 px-8">
            {@render children()}
        </div>
    </div>
</div>