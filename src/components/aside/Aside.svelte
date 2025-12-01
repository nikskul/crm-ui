<script lang="ts">
    import { page } from '$app/state';
    import { BookUser, HouseIcon } from '@lucide/svelte';
    import { Navigation } from '@skeletonlabs/skeleton-svelte';
    import LightSwitch from './LightSwitch.svelte';

    const links = [
        { label: 'Главная', href: '/', icon: HouseIcon },
        { label: 'Клиенты', href: '/customer', icon: BookUser },
    ];
    let active = "text-primary-500"
    let anchorRail = 'btn hover:preset-tonal aspect-square w-full max-w-[84px] flex flex-col items-center gap-0.5';
</script>

<aside class="grid grid-cols-[auto_1fr] h-full">
    <Navigation layout="rail" class="h-full">
        <Navigation.Header>
            <a href="/" class="font-bold text-center text-2xl w-full flex flex-col items-center" title="View Homepage" aria-label="View Homepage">
                CRM
            </a>
        </Navigation.Header>
        <Navigation.Content>
            <Navigation.Menu class="justify-start ">
                {#each links as link (link)}
                    {@const Icon = link.icon}
                    <a href={link.href} class={anchorRail + " " + (link.href === page.url.pathname ? active : "")}>
                        <Icon class="size-7"/>
                        <span class="text-sm">{link.label}</span>
                    </a>
                {/each}
            </Navigation.Menu>
        </Navigation.Content>
        <Navigation.Footer class="mb-4">
            <LightSwitch />
        </Navigation.Footer>
    </Navigation>
</aside>