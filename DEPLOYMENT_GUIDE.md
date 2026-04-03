# Detailed GitHub Pages Deployment Guide

Follow these steps to get your website live on GitHub Pages with your GoDaddy domain.

## Step 1: Export your code to GitHub
The easiest way to get your code from AI Studio to GitHub is using the built-in export tool:

1.  In the **AI Studio** interface, look at the top right corner.
2.  Click on the **Settings** (gear icon) or the **Export** button.
3.  Select **"Export to GitHub"**.
4.  Follow the prompts to connect your GitHub account and create a new repository (e.g., `premium-deception`).
5.  Once the export is finished, your code will be on GitHub!

## Step 2: Enable GitHub Actions for Deployment
I have already included a file in your project (`.github/workflows/deploy.yml`) that tells GitHub how to build your site. You just need to tell GitHub to use it:

1.  Go to your new repository on GitHub.
2.  Click the **Settings** tab at the top.
3.  On the left sidebar, click **Pages**.
4.  Under **Build and deployment** > **Source**, change the dropdown from "Deploy from a branch" to **"GitHub Actions"**.
5.  GitHub will now automatically start building your site! You can see the progress by clicking the **Actions** tab at the top.

## Step 3: Connect your GoDaddy Domain
Once the "Deploy" action in the **Actions** tab turns green (success), your site is live at a temporary address like `yourname.github.io/premium-deception/`. Now let's connect your domain:

1.  In the same **Settings > Pages** screen on GitHub, scroll down to **Custom domain**.
2.  Type in your domain (e.g., `noeliabloom.com`) and click **Save**.
3.  GitHub will tell you it's "Checking DNS..."—this is normal.

## Step 4: Update GoDaddy DNS Settings (CRITICAL)
This is the most common place where errors happen. To fix the "NotServedByPagesError", you need to add **4 A Records** and **1 CNAME Record** in your GoDaddy DNS settings.

### 1. Add these 4 "A" Records:
These point your main domain (`premium-deception.com`) to GitHub's servers.

| Type | Name | Value (IP Address) | TTL |
| :--- | :--- | :--- | :--- |
| A | @ | 185.199.108.153 | 1 Hour (or Default) |
| A | @ | 185.199.109.153 | 1 Hour (or Default) |
| A | @ | 185.199.110.153 | 1 Hour (or Default) |
| A | @ | 185.199.111.153 | 1 Hour (or Default) |

**What is TTL?** It stands for "Time To Live." It tells the internet how long to "remember" this setting. 1 Hour is standard. If you want the change to happen faster, you can set it to the lowest available (like 600 seconds or 1/2 hour), but the default is fine.

### 2. Add (or Update) this "CNAME" Record:
This makes sure `www.premium-deception.com` also works.

**If you cannot delete or edit the existing "www" CNAME record:**
This means the record is "System Protected" by GoDaddy. Here is how to unlock it:

1.  **Delete Forwarding (MOST LIKELY)**: 
    - Scroll to the very bottom of the DNS page to the **"Forwarding"** (Weiterleitung) section.
    - If you see `www` or `premium-deception.com` listed there, click the **Trash Can** icon to delete it.
    - **Wait 1 minute**, then try to delete the `www` CNAME record again.

2.  **Disconnect Website Builder**:
    - Go to your GoDaddy **My Products** page.
    - Find **"WebsiteBuilder"** or **"Websites"**.
    - Click **Manage** on your site.
    - Look for **"Settings"** or **"Site Settings"** and find an option to **"Disconnect Domain"** or **"Unpublish"**.
    - Once disconnected, the DNS record will be unlocked.

3.  **Check Domain Ownership/Protection**:
    - Ensure you don't have "Full Domain Protection" or "Ultimate Domain Protection" active that requires 2FA or a code to make changes.

**The Workaround (If all else fails):**
If you absolutely cannot delete the `www` record:
- **Just add the 4 A-Records** for `@`.
- Your site will be live at `premium-deception.com`.
- Most people don't type `www` anymore anyway, so your site will still be fully functional!

| Type | Name | Value |
| :--- | :--- | :--- |
| CNAME | www | `yourname.github.io` (Replace `yourname` with your GitHub username) |

*Note: If you see other CNAME records like `blog` or `shop`, you can leave them alone. They won't interfere with your main site.*

### 3. Verify on GitHub:
1.  Go back to **Settings > Pages** on GitHub.
2.  Click **"Check again"** or re-enter your domain and click **Save**.
3.  **Wait**: DNS changes can take up to 24 hours to "propagate" (spread across the internet), though it usually only takes 10-30 minutes.
4.  Once verified, check the box **"Enforce HTTPS"** to make your site secure.

## Troubleshooting
- **"NotServedByPagesError"**: This means GoDaddy hasn't updated its records yet, or one of the IP addresses above is missing. Double-check that you have all four `A` records.
- **Images not showing?**: If you are using the default GitHub address (`yourname.github.io/repo-name/`) instead of your custom domain, let me know. I'll need to update one line of code to make sure the images find the right path.
- **404 Error?**: This usually means the GitHub Action is still running or you haven't switched the Source to "GitHub Actions" in the Pages settings.
