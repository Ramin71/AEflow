// data-export.js

function generateTimestamp() {
    const d = new Date();
    return `${d.getFullYear()}${(d.getMonth()+1).toString().padStart(2, '0')}${d.getDate().toString().padStart(2, '0')}_${d.getHours().toString().padStart(2, '0')}${d.getMinutes().toString().padStart(2, '0')}${d.getSeconds().toString().padStart(2, '0')}`;
}
function exportCanvasAsJPG() {
    if (!processedCanvas || processedCanvas.style.display === 'none') { alert("ابتدا یک تصویر را پردازش کنید."); return; }
    try {
        const link = document.createElement('a');
        link.href = processedCanvas.toDataURL('image/jpeg', 0.9);
        link.download = `bubble_image_${generateTimestamp()}.jpg`;
        link.click();
    } catch (e) { alert("خطا در تولید خروجی JPG."); }
}
function exportDataAsJSON() {
    if (processingHistory.length === 0) { alert("هنوز هیچ پردازشی انجام نشده است."); return; }
    // We need a custom replacer to handle the fact that OpenCV contours can't be serialized.
    const replacer = (key, value) => {
        if (key === 'contour') {
            return 'OpenCV_Contour_Object'; // Or convert to a serializable format if needed
        }
        return value;
    };
    const blob = new Blob([JSON.stringify(processingHistory, replacer, 2)], { type: "application/json" });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `bubble_data_${generateTimestamp()}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
}
function exportDataAsXLSX() {
    if (processingHistory.length === 0) { alert("هنوز هیچ پردازشی انجام نشده است."); return; }
    if (typeof XLSX === 'undefined') { alert("کتابخانه Excel بارگذاری نشده است."); return; }

    const wb = XLSX.utils.book_new();

    // Sheet 1: Summary
    const summaryHeaders = ["ردیف", "تاریخ", "کل", "بزرگ", "% بزرگ", "متوسط", "% متوسط", "کوچک", "% کوچک", "کیفیت", "تخلخل", "غلظت ۲بعدی", "غلظت ۳بعدی"];
    const summaryData = processingHistory.map(r => [
        r.recordId, r.jalaaliTimestamp,
        r.summary.totalBubbles,
        r.summary.categories.large.count, r.summary.categories.large.percentage,
        r.summary.categories.medium.count, r.summary.categories.medium.percentage,
        r.summary.categories.small.count, r.summary.categories.small.percentage,
        r.summary.qualityAssessment, r.summary.porosity,
        r.summary.concentration, r.summary.concentration3d
    ]);
    const wsSummary = XLSX.utils.aoa_to_sheet([summaryHeaders, ...summaryData]);
    XLSX.utils.book_append_sheet(wb, wsSummary, "Analysis Summary");

    // Sheet 2: Bubble Details
    const detailsHeaders = ["شناسه رکورد", "شناسه حباب", "مساحت (px²)", "دسته", "منبع تشخیص", "Box Coordinates"];
    let detailsData = [];
    processingHistory.forEach(record => {
        record.detailedBubbles.forEach((bubble, index) => {
            detailsData.push([
                record.recordId,
                index + 1,
                bubble.area.toFixed(2),
                bubble.category,
                bubble.source,
                bubble.box ? bubble.box.map(c => c.toFixed(2)).join(', ') : 'N/A'
            ]);
        });
    });
    const wsDetails = XLSX.utils.aoa_to_sheet([detailsHeaders, ...detailsData]);
    XLSX.utils.book_append_sheet(wb, wsDetails, "Bubble Details");

    XLSX.writeFile(wb, `bubble_analysis_${generateTimestamp()}.xlsx`);
}
function exportDataAsSQL() {
    // This function remains high-level as SQL generation is complex
    if (processingHistory.length === 0) { alert("هنوز هیچ پردازشی انجام نشده است."); return; }
    let statements = "/* -- SQL Export for Bubble Analysis (Summary) -- */\n";
    processingHistory.forEach(r => {
        const s = r.summary;
        statements += `INSERT INTO AnalysisSummary (Timestamp, Total, Large, Medium, Small) VALUES ('${r.gregorianTimestamp}', ${s.totalBubbles}, ${s.categories.large.count}, ${s.categories.medium.count}, ${s.categories.small.count});\n`;
    });
    const blob = new Blob([statements], { type: 'application/sql;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `bubble_insert_${generateTimestamp()}.sql`;
    link.click();
    URL.revokeObjectURL(link.href);
}
