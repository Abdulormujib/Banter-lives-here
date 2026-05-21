# Updating The Trophy Cabinet

Use this whenever a new winner needs to go on the website.

1. Open `FPL_Trophy_Cabinet.xlsx`.
2. Add the new trophy result in the workbook.
3. Save and close Excel.
4. Right-click `Update-Website-Data.ps1`.
5. Choose `Run with PowerShell`.
6. Upload the refreshed `data.json` and `data.js` files to the GitHub repository.
7. Commit the change on GitHub.

GitHub Pages will update the live website after a minute or two.

The updater expects the workbook here by default:

`C:\Users\Damol\Downloads\FPL_Trophy_Cabinet.xlsx`

If the workbook moves later, run the updater from PowerShell like this:

```powershell
.\Update-Website-Data.ps1 -WorkbookPath "C:\path\to\FPL_Trophy_Cabinet.xlsx"
```
