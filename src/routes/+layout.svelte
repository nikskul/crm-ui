<script lang="ts">
    import favicon from '$lib/assets/favicon.svg';
    import Footer from '../components/footer/Footer.svelte';
    import Aside from '../components/aside/Aside.svelte';

    let {children} = $props();
</script>

<svelte:head>
    <link rel="icon" href={favicon}/>
</svelte:head>

<div class="page-wrap">
    <Aside/>
    <div style="width: 100%; padding: 2em 2em">
        {@render children()}
    </div>
</div>
<Footer/>


<style>
    :global(html, body) {
        height: 100%;
        padding: 0;
        margin: 0;
        font-family: Arial, serif;
        font-size: 18px;
    }

    .page-wrap {
        display: flex;
        flex-direction: row;
        min-height: 100%;
    }
</style>

