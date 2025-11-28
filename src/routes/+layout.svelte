<script lang="ts">
    import './layout.css';
    import favicon from '$lib/assets/favicon.svg';
    import Footer from '../components/footer/Footer.svelte';
    import Aside from '../components/aside/Aside.svelte';

    let { children } = $props();
</script>

<svelte:head>
    <link rel="icon" href={favicon}/>
</svelte:head>

<div class="grid grid-cols-1 md:grid-cols-[auto_1fr] min-h-full">
    <Aside/>
    <div class="p-8 h-full w-full [&>label]:text-lg">
        {@render children()}
    </div>
</div>
<Footer/>

