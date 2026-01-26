connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    const list = this.shadowRoot.querySelector('.list-group');

    this.resources.forEach(resource => {
        const item = document.createElement('resource-item');

        item.setAttribute('title', resource.title);
        item.setAttribute('category', resource.category);
        item.setAttribute('description', resource.description);
        item.setAttribute('location', resource.location);

        list.appendChild(item);
    });
}
