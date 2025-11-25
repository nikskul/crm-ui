<script>
    export let caption = "Copyright 2025 &copy Nikita Skulyberdin"
</script>


<footer>
    <p style="display: block; margin: auto">
         {@html caption}
    </p>
</footer>

<style>
    :root {
        --footer-height: 2em;
    }

    footer {
        display: flex;
        font-weight: bold;
        color: rgba(0, 0, 0, 0.65);
        align-items: center;
        flex-direction: column;
        bottom: 0;
        height: var(--footer-height);
        width: 100%;
        text-align: center;
        background-color: darkgray
    }
</style>