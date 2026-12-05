const GFLlib = {
    functions: {
        display: {
            hide: function hide(id) {document.getElementById(id).style.display = "none"},
            show: function show(id) {document.getElementById(id).style.display = "block"},
            qHide: function qHide(cls) {document.querySelector(cls).style.display = "none"},
            qShow: function qShow(cls) {document.querySelector(cls).style.display = "block"},
            aHide: function aHide(cls) {document.querySelectorAll(cls).forEach(function(e){e.style.display = "none"})},
            aShow: function aShow(cls) {document.querySelectorAll(cls).forEach(function(e){e.style.display = "block"})},
            docGrab: function docGrab(id) {return document.getElementById(id)},
            qGrab: function qGrab(cls) {return document.querySelector(cls)},
            aGrab: function aGrab(cls) {return document.querySelectorAll(cls)}
        }
    },
    classes: {
        styleManager: 
            class StyleManager {
            static styles = {};

            static setStyleVar(property, value, name) {
                this.styles[name] = {
                property,
                value
            };
        }

            static apply(element, name) {
                const style = this.styles[name];

                if (style) {
                    element.style.setProperty(
                        style.property,
                        style.value
                    );
                }
            }
        }
    }
}

export default GFLlib;