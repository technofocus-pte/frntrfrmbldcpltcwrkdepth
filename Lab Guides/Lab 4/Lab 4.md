# Lab 4 – Build and deploy Caldova's Project Office plugin with MCP

## Lab scenario

Caldova's project managers often learn about a client's trouble too late, sometimes from the client. Several of Caldova's clients are listed companies, and their latest filings flag cost cuts, layoffs or new risks weeks before anyone mentions them in a project meeting. Today each PM checks these filings by hand, if at all.

Daniel, Head of the Project Office, wants this check available to all 25 PMs as a governed, approved tool. He doesn't want people uploading copies of reports or installing their own add-ins. It must pull live data, be approved by an admin, and be deployed from one place.

You are Elena, the Copilot Platform Engineer. You will build the Caldova Project Office plugin: seven skills plus a remote MCP connector to SEC EDGAR, packaged as one app. You will generate the package in Cowork, check the manifest, publish it through the Microsoft 365 Admin Center, and install it in Cowork. This first version reads public client filings. Later labs add Caldova's own project data and Entra SSO to the same plugin.

> **Important:** The plugin only reads public SEC filings. It does not write to Caldova's project list, the delivery tracker or any client system.

## What you will learn

By the end of this lab, you will be able to:

- Generate a complete Cowork plugin package from one structured prompt.
- Explain the parts of a plugin: app manifest, skills, remote MCP connector and icons.
- Check a manifest for the most common errors before you upload it.
- Publish a custom plugin through the Microsoft 365 Admin Center and assign it to users.
- Install the plugin in Cowork and confirm the right skill and MCP connector run for a request.

## Prerequisites

You need:

- A Microsoft 365 account with a Copilot (Premium) license and Cowork enabled.
- Global Admin or equivalent rights, to upload a custom app in the Microsoft 365 Admin Center.
- Microsoft Edge or Chrome, and a text editor to open manifest.json.

## Steps

The whole lab takes about 60 to 90 minutes. Most of the waiting is in Exercise 2, while Cowork builds the package.

### Exercise 1: Open Cowork (5 min)

1. Sign in at +++https://m365.cloud.microsoft+++ with the lab admin account.

2. Open **Copilot** and select the **Cowork** tab, next to Chat.

    ![A screenshot of a computer Description automatically generated](./media/image1.png)

3. **Check access**: click **Plugins** in the left menu (or **+** in the task box > **Plugins**), then select the **Cowork** tab at the top of the page. If you see the **plugin search box** and the **Added** list, you're ready.

    ![A screenshot of a chat Description automatically generated](./media/image2.png)

### Exercise 2: Generate the plugin (15 min)

**Before you send: read the prompt.** Open **Lab4 Build Prompt.txt** and skim each section. The prompt is the full specification for the plugin, so knowing it helps you spot a wrong result in Exercise 3.

| **Prompt section** | **What it tells Cowork** |
|---|---|
| Title and opening lines | What to build: the Caldova Project Office plugin with 7 skills and 1 MCP connector |
| Output Path, Package Structure | Where to save the files and how to lay out the folders |
| manifest.json | The exact app manifest to write, including the SEC EDGAR connector and its server address |
| Schema Rules | Rules the Admin Center checks on upload |
| SKILL.md Frontmatter; Skills, Fluent icons, and trigger phrases | How to write each skill, and the phrases that trigger it |
| Icons, Packaging | How to draw the two icons and build the ZIP |
| Validation Checklist, Upload, Success Criteria | What Cowork must check and report when it finishes |

Three rules cause most upload failures. Find each one in the prompt:

- **agentSkills** and **agentConnectors** must be top-level in the manifest, never under copilotAgents.
- **manifestVersion** must be "devPreview", and **packageName** must be present.
- **cowork.category** and **cowork.icon** must sit under **metadata** in every SKILL.md.

1. Click **New** in the left menu. In the **Start a task** box, make sure **Cowork** is selected, not Chat.

2. Copy the whole build prompt from **Lab4 Build Prompt.txt**, from the title line to the end of **Success Criteria**, and paste it into the task box.

    ![A screenshot of a computer Description automatically generated](./media/image3.png)

3. Press **Enter** and wait. Watch the **Workspace** panel on the right until every step shows complete: folders, manifest (with a new GUID), 7 skills, 2 icons, ZIP.

    ![](./media/image4.png)

### Exercise 3: Download and review the package (10 min)

1. In the **Workspace** panel > **Output**, click **…** on the ZIP > **Open in OneDrive**.

    ![A screenshot of a computer Description automatically generated](./media/image5.png)

2. In OneDrive, download **microsoft-financial-research-tools.zip** from the top left corner. **Open** the folder in File Explorer and **extract** it.

    ![A screenshot of a computer Description automatically generated](./media/image6.png)

    ![A screenshot of a computer Description automatically generated](./media/image7.png)

3. Check the root holds **manifest.json**, **color.png**, **outline.png** and a **skills** folder with 7 subfolders.

    ![A screenshot of a computer Description automatically generated](./media/image8.png)

    ![A screenshot of a computer Description automatically generated](./media/image9.png)

4. Open **manifest.json** in a text editor and confirm:
    - **manifestVersion** is "devPreview", **name.short** is "Caldova Project Office", and **packageName** is present.
    - **agentSkills** and **agentConnectors** are top-level, not under copilotAgents.
    - The connector's **authorization.type** is "None".
    - **validDomains** contains secedgar.caseyjhand.com.

    ![A screenshot of a computer Description automatically generated](./media/image10.png)

5. Open any **SKILL.md** and confirm **cowork.category** and **cowork.icon** sit under **metadata**.

    ![A screenshot of a computer Description automatically generated](./media/image11.png)

    ![](./media/image12.png)

### Exercise 4: Validate (5 min)

1. Confirm **color.png** is 192 × 192 and **outline.png** is 32 × 32 (right-click > **Properties** > **Details**).

    ![A screenshot of a computer Description automatically generated](./media/image13.png)

    ![A screenshot of a computer Description automatically generated](./media/image14.png)

2. **If you changed any file, ask Cowork to rebuild the ZIP and download it again. The Admin Center checks the ZIP, not the loose files.**

### Exercise 5: Publish and install (15 min)

1. Go to +++https://admin.cloud.microsoft+++ > **Settings** > **Integrated apps**.

    ![](./media/image15.png)

2. Click **Upload custom apps**.

    ![A screenshot of a computer Description automatically generated](./media/image16.png)

3. For **App type**, choose **Apps, Teams app, Office Add-in, agent, or skill for Microsoft 365**.

    ![A screenshot of a computer Description automatically generated](./media/image17.png)

4. Click **Choose File**, select the ZIP, then **Open**.

    ![A screenshot of a computer Description automatically generated](./media/image18.png)

    ![A screenshot of a computer Description automatically generated](./media/image19.png)

5. Wait for **Manifest file validated**, then **Next**.

    ![A screenshot of a computer Description automatically generated](./media/image20.png)

6. On **Configuration**, click **Next**.

    ![A screenshot of a computer Description automatically generated](./media/image21.png)

7. On **Add users**, choose **Just me**, then **Next**.

    ![A screenshot of a computer Description automatically generated](./media/image22.png)

8. Click **Finish deployment** on the **Deployment** tab.

    ![](./media/image23.png)

9. Deployment runs; this may take a few seconds.

    ![](./media/image24.png)

    ![A screenshot of a computer Description automatically generated](./media/image25.png)

10. Then select **View this deployment**. Status should be **OK**. A "publisher not verified" note under **Security & Compliance** is expected.

    ![](./media/image26.png)

    ![A screenshot of a computer Description automatically generated](./media/image27.png)

    ![A screenshot of a computer Description automatically generated](./media/image28.png)

11. Back in **Copilot**, click **Plugins** in the left menu and select the **Cowork** tab.

    ![A screenshot of a computer Description automatically generated](./media/image29.png)

12. **Refresh** the page once. **Caldova Project Office** should already show under **Added**, because the admin deployment adds it for you.

    > **Note:** If it is not showing in the **Added** list, search for +++Caldova Project Office+++ in the search box.

    ![A screenshot of a computer Description automatically generated](./media/image30.png)

13. Click the plugin to open it, then turn on the **toggle** at the top right. Check that the page lists the **SEC EDGAR** connection and the seven skills.

    ![A screenshot of a computer Description automatically generated](./media/image31.png)

### Exercise 6: Test the Plugin (10 min)

1. Click **New** in the left menu, make sure **Cowork** is selected in the task box, and enter:

    +++Give me a snapshot of Microsoft.+++

    ![A screenshot of a chat Description automatically generated](./media/image32.png)

2. Confirm the **company-snapshot** skill runs and pulls SEC EDGAR filings (10-K, 10-Q, 8-K).

    ![A screenshot of a computer Description automatically generated](./media/image33.png)

    ![A screenshot of a computer Description automatically generated](./media/image34.png)

3. **Try the other six skills:**
    - +++Show Microsoft's five-year revenue trend.+++
    - +++Compare Microsoft and Google.+++
    - +++What are Microsoft's risk factors?+++
    - +++Analyze Microsoft's latest earnings.+++
    - +++Who is Microsoft's CEO?+++
    - +++Find filings mentioning Artificial Intelligence.+++

## Quick troubleshooting

[TABLE]

## Lab summary

You built, checked and published the first version of Caldova's Project Office plugin, and Caldova's project managers can now research a listed client's filings from Cowork. In this lab you:

- Generated a complete plugin package (manifest, 7 skills, SEC EDGAR MCP connector, 2 icons, ZIP) from one prompt in Cowork.
- Checked the manifest for the errors that most often block an upload.
- Uploaded the ZIP in the Microsoft 365 Admin Center and deployed it to selected users.
- Turned the plugin on in Cowork and confirmed the right skill and connector ran for each question.

**Key takeaways**

- A clear, structured prompt is the plugin's specification. The more exact it is, the less you fix by hand.
- The Admin Center checks the ZIP, not the loose files, so rebuild the ZIP after any change.
- An admin deployment adds the plugin for assigned users. They only need to turn it on.
- An MCP connector lets the plugin query live data without storing any of it in the package.
