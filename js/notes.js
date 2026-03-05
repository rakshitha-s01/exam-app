async function loadPDFs(examType) {
    const pdfList = document.getElementById("pdf-list");
    pdfList.innerHTML = "<p>Loading...</p>";

    const response = await fetch("pdfs.json");
    const data = await response.json();

    if (!data[examType]) {
        pdfList.innerHTML = "<p>No PDFs found.</p>";
        return;
    }

    pdfList.innerHTML = "";
    
    data[examType].forEach(pdf => {
        const item = document.createElement("div");
        item.classList.add("pdf-item");
        item.innerHTML = `
            <h3>${pdf.name}</h3>
            <a href="${pdf.file}" target="_blank">📥 Open / Download</a>
        `;
        pdfList.appendChild(item);
    });
}
