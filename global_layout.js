class GlobalHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header class="global-header">
        <div class="navbar">
        <nav>
        <a href="/">Home</a> <span style="color:white">|</span>
        <a href="/about/">About me</a> <span style="color:white">|</span>
        <a href="/about/contact/socials">Social medias</a> <span style="color:white">|</span>
        <a href="/about/faq">Frequently asked questions</a>
        </nav>
        </div>
        <br>
        </header>
        `;
    }
}
class GlobalFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <footer class="global-footer">
        <br>
        <br>
        <br>
        <br>
        <br>
        <br>
        <div class="foot">
        <p>All content under CC-BY-SA 4.0 International license unless otherwise specified, <a href="/copyright">more information here</a>.</p>
        <p>Contact me <a href="/about/contact/">here</a> for any inquiries.</p>
        </div>
        </footer>
        `;
    }
}

customElements.define('global-header', GlobalHeader);
customElements.define('global-footer', GlobalFooter);
