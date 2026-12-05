GFLlib = {
    functions: {
        display: {
            hide: function hide(id) {document.getElementById(id).style.display = "none"},
            show: function show(id) {document.getElementById(id).style.display = "block"},
            qHide: function qHide(cls) {document.querySelector(cls).style.display = "none"},
            qShow: function qShow(cls) {document.querySelector(cls).style.display = "block"}
        }
    }
}