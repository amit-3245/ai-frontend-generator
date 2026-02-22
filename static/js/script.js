function generateUI(){

    let prompt = document.getElementById("prompt").value;

    fetch("/generate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({prompt: prompt})
    })
    .then(response => response.json())
    .then(data => {

        let output = data.code;

        let html = output.split("CSS:")[0].replace("HTML:", "");
        let css = output.split("JavaScript:")[0].split("CSS:")[1];
        let js = output.split("JavaScript:")[1];

        document.getElementById("htmlCode").value = html;
        document.getElementById("cssCode").value = css;
        document.getElementById("jsCode").value = js;

        let preview = document.getElementById("preview").contentWindow.document;
        preview.open();
        preview.write(`
        <style>${css}</style>
        ${html}
        <script>${js}<\/script>
        `);
        preview.close();
    });
}

function showTab(type){
    document.getElementById("htmlCode").style.display="none";
    document.getElementById("cssCode").style.display="none";
    document.getElementById("jsCode").style.display="none";

    if(type=="html"){
        document.getElementById("htmlCode").style.display="block";
    }
    if(type=="css"){
        document.getElementById("cssCode").style.display="block";
    }
    if(type=="js"){
        document.getElementById("jsCode").style.display="block";
    }
}

function downloadCode(){

    let html = document.getElementById("htmlCode").value;
    let css = document.getElementById("cssCode").value;
    let js = document.getElementById("jsCode").value;

    fetch("/download", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            html: html,
            css: css,
            js: js
        })
    })
    .then(response => response.json())
    .then(data => {
        alert("Files Downloaded in 'generated' Folder");
    });
}