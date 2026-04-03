# Google Sheets Waitlist Setup Guide

Follow these 4 steps to connect your website to a Google Sheet.

### 1. Create your Sheet
1.  Go to [sheets.new](https://sheets.new) to create a new spreadsheet.
2.  Name it "Book Waitlist".
3.  In the first row, add three headers: **First Name** (Cell A1), **Email** (Cell B1), and **Timestamp** (Cell C1).

### 2. Add the Script
1.  In your Google Sheet, go to **Extensions** > **Apps Script**.
2.  Delete any code in the editor and paste this in:

```javascript
function doGet(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var firstName = e.parameter.firstName || "";
    var email = e.parameter.email;
    var timestamp = e.parameter.timestamp || new Date().toISOString();

    if (email) {
      sheet.appendRow([firstName, email, timestamp]);
      return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
    } else {
      return ContentService.createTextOutput("Error: No email found").setMimeType(ContentService.MimeType.TEXT);
    }
  } catch (error) {
    return ContentService.createTextOutput("Error: " + error.toString()).setMimeType(ContentService.MimeType.TEXT);
  }
}

function doPost(e) {
  return doGet(e);
}
```

### 3. Deploy the Script
1.  Click the blue **"Deploy"** button at the top right.
2.  Select **"New deployment"**.
3.  Choose **"Web app"** as the type.
4.  Set **"Execute as"** to **"Me"**.
5.  Set **"Who has access"** to **"Anyone"** (this is safe, it just lets your website send data).
6.  Click **"Deploy"** and authorize the script.
7.  **Copy the "Web App URL"** it gives you.

### 4. Connect to your Website
1.  In your website's code, open the `.env` file (or your hosting settings).
2.  Add this line:
    `VITE_GOOGLE_SCRIPT_URL=YOUR_COPIED_URL_HERE`
3.  Redeploy your site.

**That's it! Every signup will now appear in your Google Sheet instantly.**
