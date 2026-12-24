# Lab 2 - Build Caldova’s Project Agent grounded in Work IQ with MCP
 
## Scenario: Caldova Consulting
 
Caldova Consulting’s project office has 25 project managers running about 600 client projects. The project register (budgets, forecasts, RAG status and go-live dates) lives in a Power Apps model-driven app on Dataverse, alongside Dynamics 365 Project Operations. Milestones live in an Azure DevOps delivery tracker. Decisions and requests arrive in Outlook and Teams.
 
Every Monday, Daniel, Head of the Project Office, asks for an exception review: which projects are Red, which have gone quiet, and what each PM will do next. Today Ananya and the other PMs build it by hand from three systems. Copilot can already see their mail and files, but it can’t see the project register or the delivery tracker.
 
You are Elena, Caldova’s Copilot Platform Engineer. In this lab you ground Copilot in Caldova’s business data, use that grounding from Cowork, and then build Caldova’s Project Agent in code on the Work IQ MCP server.
 
By the end you will have:
 
- A decision record of which extension (skill, plugin, MCP tool, connector or Work IQ API) fits each Caldova need
- The Caldova Project Register: a Dataverse table and model-driven app you build, made available to Copilot through Business Applications in Work IQ
- A Copilot connector design for the delivery tracker: connector type, access and a crawl schedule that matches how Caldova uses it
- A Monday exception review run by Cowork, with one checkpoint cancelled and one approved
- **Caldova’s Project Agent**: a code-defined agent on the remote Work IQ MCP server, limited to read-only tools, that answers Daniel’s exception question with sources
- The same Work IQ grounding called over A2A and REST, so you can choose the right protocol for each Caldova app
 
## Lab files and prerequisites
 
### Access you need
 
No lab-specific setup is needed. You build everything in the lab. Your tenant needs the same baseline as the other labs in this course:
 
- A lab account with **Global Administrator** rights, a **Microsoft 365 Copilot** licence and **Cowork** access.
- **Copilot Credits** (usage-based billing) available to your account, for the Work IQ API calls in Exercise 5.
- A Power Platform **default environment** with Dataverse (most tenants have one).
- On the lab VM: Microsoft Edge, Visual Studio Code with GitHub Copilot signed in, and PowerShell 7.
 
### Lab files (in C:\LabFiles)
 
[TABLE]
 
**What’s in caldova-project-register.csv (source of truth for this lab)**
 
[TABLE]
 
> **Notice this:** All dates in this lab are judged “as of 15 December 2026”, so everyone gets the same answer whatever day you run it. The Azure DevOps delivery tracker in the scenario isn’t built; in Exercise 3 you design its connector.
 
## Get started
 
Copilot needs a few minutes to index a new email and to apply tenant settings. Do both now, so they’re ready by Exercise 2.
 
### Step A – Send yourself Daniel’s request
 
In this lab, your own mailbox plays Daniel’s inbox and yours.
 
1. Open **C:\LabFiles\Lab2\week51-request.txt** in Notepad.
 
    ![A screenshot of a computer Description automatically generated](./media/image1.png)
 
2. In Edge, go to +++https://outlook.office.com+++ and sign in with the lab account. Select **New mail**.
 
    ![A screenshot of a computer Description automatically generated](./media/image2.png)
 
3. In **To**, enter your own lab address. Copy the subject line from the **week51-request.txt** file (without "Subject: ") into **Add a subject**, and paste the rest of the file into the body.
 
4. Select **Send**.
 
    ![A screenshot of a computer Description automatically generated](./media/image3.png)
 
5. Make sure you **receive** the mail in the **Inbox**.
 
    ![A screenshot of a computer Description automatically generated](./media/image4.png)
 
### Step B – Switch on business data for Copilot
 
1. Open a new tab and go to +++https://admin.cloud.microsoft+++.
 
2. Select **Copilot** > **Settings**. (If **Copilot** is hidden, select **Show all** first.)
 
    ![](./media/image5.png)
 
3. Switch to the **All Settings** tab and select **Business Applications data in Work IQ available to Copilot**. (In some tenants it is still named **Dataverse data available in Microsoft 365 Copilot**. Use the search box above the list if you can’t see it.)
 
    ![](./media/image6.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image7.png)
 
4. Select **All users** (or **Specific groups** with a group you belong to) and select **Save**.
 
    ![](./media/image8.png)
 
5. Expand **Agents** and then select **Tools** from the left navigation pane.
 
    ![A screenshot of a computer Description automatically generated](./media/image9.png)
 
6. Select **Agents** > **Tools**. In **Search by name**, type +++Work IQ+++. Confirm **Work IQ MCP** (no “Preview” in the name) shows **Status: Available**. If it shows **Blocked**, select it and make it available to your account.
 
    ![A screenshot of a computer Description automatically generated](./media/image10.png)
 
> **Notice this:** This switch doesn’t grant anyone new data access. People still see only the Dataverse rows their security roles allow. In production, Caldova would pick **Specific groups** to pilot it with the project office first.
 
### Step C – Create the Caldova-Projects environment
 
1. Open a new tab and go to +++https://admin.powerplatform.microsoft.com+++.
 
2. Select **Manage** > **Environments**, then select **New** on the command bar.
 
    ![A screenshot of a computer Description automatically generated](./media/image11.png)
 
3. Set **Name** to +++Caldova-Projects+++ and **Type** to **Sandbox**. Set **Macro Region Geography** to the same macro region as your default environment, for example **North America**. Power Platform picks the exact region within it.
 
    ![](./media/image12.png)
 
4. If you see **Add a Dataverse data store?**, set it to **Yes**.
 
    ![](./media/image13.png)
 
5. In **Add Dataverse**:
    - Leave **Language** (**English (United States)**) and **Currency** (**USD ($)**) as they are.
    - Under **Security group**, select **+ Select**, choose **None** (open access across your tenant), and confirm.
    - Leave **Enable Dynamics 365 apps?** and **Deploy sample apps and data?** set to **No**.
 
    Select **Save**.
 
    ![A screenshot of a computer Description automatically generated](./media/image14.png)
 
    ![](./media/image15.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image16.png)
 
6. Don’t wait. The environment shows **Preparing** for a few minutes; carry on with Exercise 1 and check it again at the start of Exercise 2.
 
    ![](./media/image17.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image18.png)
 
> **Notice this:** As the creator, you’re automatically **System Administrator** in Caldova-Projects. That’s the role you need to change its settings and create tables. Keeping lab work out of the default environment is also what Caldova would do in production.
 
## Exercise 1 – Choose: Govern which extensions Caldova’s agents can use
 
**Goal:** As Caldova’s platform engineer, confirm Copilot’s gap, then go to where each kind of extension is managed, inspect what it can do, and control who can use the Work IQ MCP server.  
**Finish line:** The Work IQ MCP server’s read and write tools identified, its availability set to your account, and a federated connector found.
 
### Task 1.1 – Confirm the gap
 
1. In Edge, go to +++https://m365.cloud.microsoft+++. The Copilot app opens on **Home**.
 
    ![A screenshot of a computer Description automatically generated](./media/image19.png)
 
2. In the left pane, select **New**. Under the **Message Copilot** box, make sure **Chat** is selected, not **Cowork**. Leave **Work IQ** and **Auto** at the top of the page as they are.
 
    ![A screenshot of a computer Description automatically generated](./media/image20.png)
 
3. Send this prompt:
 
    +++From the Caldova Project Register, which projects are Red, and what is each one's forecast variance?+++
 
    ![A screenshot of a chat Description automatically generated](./media/image21.png)
 
4. Copilot replies that it couldn’t locate the **Caldova Project Register** and asks you to upload it (Excel or CSV) or share a link. This is the gap: Caldova’s business data isn’t reachable yet. **Don’t upload the CSV.**
 
    In **Exercise 2** you make the register reachable through Work IQ, then ask the same question again.
 
    ![](./media/image22.png)
 
### Task 1.2 – Inspect an MCP server and its tools
 
1. Go to +++https://admin.cloud.microsoft+++ and select **Agents** > **Tools**.
 
2. Look at the **Type** column. Every entry, including the MCP servers, is listed as a **Plugin**: the plugin is the package an admin governs and deploys, and an MCP server is what runs inside it.
 
    ![](./media/image23.png)
 
3. In **Search by name**, type +++Work IQ+++. You see 9 items. The entries ending in **(Preview)** are separate servers for one workload each (Teams, Word, Outlook Mail and so on).
 
    ![A screenshot of a computer Description automatically generated](./media/image24.png)
 
4. Select **Work IQ MCP** (no “Preview” in the name). Confirm its **Status** is **Available**.
 
    ![A screenshot of a computer Description automatically generated](./media/image25.png)
 
5. Stay on the **Overview** tab and scroll down to **Components**. Under **Agent connectors** there is one row: **Work IQ MCP**, type **MCP Server**, described as able to read, create, update and delete Microsoft 365 entities. This is the plugin and MCP server relationship in practice: the **Plugin** at the top of the pane is the package you govern, and the **MCP Server** inside it holds the tools. Don’t select **Install** or **Block** at the top of the pane. The pane doesn’t list the server’s individual tools, so use this table to sort them into reads and writes:
 
    [TABLE]
 
    ![](./media/image26.png)
 
    You apply this decision in **Exercise 5**, when you write the agent’s tools: line.
 
### Task 1.3 – Control who can use the Work IQ MCP server
 
1. Still in the **Work IQ MCP** details pane, select the **Users** tab (next to **Overview**).
 
2. Select **Specific users or groups**, add your own lab account, and select **Save**.
 
    ![](./media/image27.png)
 
    ![](./media/image28.png)
 
3. Close the details pane and confirm the **Status** still shows **Available**.
 
    ![](./media/image29.png)
 
> **Notice this:** In production, Caldova would add the **Caldova Project Office** group here instead of one person. Blocking a server here stops every user and every agent from using it, whatever the agent’s own settings say.
 
### Task 1.4 – Find a connector
 
1. In the left navigation, select **Copilot** > **Connectors**.
 
2. Notice that connectors are managed here, not under **Agents** > **Tools**. A connector brings data ***in*** for Copilot to read. It has no actions.
 
    ![](./media/image30.png)
 
3. Select the **Your Connections** tab. Next to **Filters**, select **Type** and choose **MCP**. Every connection left in the list is a **federated** connector: it fetches data live over MCP with the user’s own sign-in and indexes nothing. Find one whose **State** is **Ready** (for example **Airstream**). A **synced** connector would crawl data into the index instead; you design one in Exercise 3.
 
    ![A screenshot of a computer Description automatically generated](./media/image31.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image32.png)
 
Where each extension is managed:
 
[TABLE]
 
**Quick check:** Caldova’s Project Agent must never write records. Where do you control that?
 
- ✅ In both places: the admin decides which MCP servers are available (Task 1.3), and the agent’s tools: line leaves out the write tools (Exercise 5).
 
## Exercise 2 – Ground: Build the project register and bring it into Work IQ
 
**Goal:** Build Caldova’s project register as a Dataverse table and model-driven app, then make it available to Copilot at the environment and app levels.  
**Finish line:** Copilot answers a register question with the two expected projects and correct variances.
 
> **Why no connector?** Dynamics 365 and Power Apps store their data in Dataverse, inside Microsoft’s cloud. Business Applications in Work IQ reasons over it in place and respects each user’s Dataverse security roles. You switched it on for the tenant in Get started; now you switch it on for the environment and the app.
 
### Task 2.1 – Prepare the environment (2 min)
 
1. Go back to the **Power Platform admin center** tab (+++https://admin.powerplatform.microsoft.com+++) and select **Manage** > **Environments**.
 
2. Check that **Caldova-Projects** shows **Ready** (select **Refresh** if it still shows Preparing).
 
    ![A screenshot of a computer Description automatically generated](./media/image18.png)
 
3. Then select the name **Caldova-Projects**, not the checkbox.
 
    ![](./media/image33.png)
 
4. On the command bar, select **Settings**, expand **Product** and select **Features**.
 
    ![](./media/image34.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image35.png)
 
5. On the **Features** page, make these three changes. They sit in different sections, so scroll down the page. Then select **Save** at the bottom:
    - **Copilot** section: turn on **Allow users to analyze data using an AI-powered chat experience in canvas and model-driven apps**.
 
        ![](./media/image36.png)
 
    - **Work IQ** section: turn the setting **On**. It switches on **Allow Dataverse data from this environment to be available to Microsoft Copilot**, along with search indexing, semantic models and business skills.
 
        ![A screenshot of a computer Description automatically generated](./media/image37.png)
 
    - **Dataverse search** section (top right): confirm **Turn on search indexing to support Dataverse intelligence (Work IQ) in AI and agent experiences** is ticked. It’s greyed out because the **Work IQ** setting includes search indexing and controls it, so you can’t change it here. Leave **Show global search bar in all model driven apps** as it is.
 
        ![A screenshot of a computer Description automatically generated](./media/image38.png)
 
    Leave **Dataverse Model Context Protocol** as it is. This lab reaches Dataverse through Work IQ, not through the separate Dataverse MCP server.
 
6. Leave every other setting unchanged. If a name differs, use the **Search** box at the top of the Settings page.
 
### Task 2.2 – Import the register as a Dataverse table (3 min)
 
1. Open a new tab and go to +++https://make.powerapps.com+++. In the top-right **Environment** picker, select the **Caldova-Projects** environment.
 
    ![](./media/image39.png)
 
2. Select **Tables** from the left navigation pane. Then choose **Import data from Excel or .CSV file**.
 
    ![](./media/image40.png)
 
3. Upload **C:\LabFiles\Lab2\caldova-project-register.csv** and wait for the preview to appear.
 
    ![](./media/image41.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image42.png)
 
4. In the preview, open the table’s properties (select **Edit table properties**, or the table name).
 
    ![](./media/image43.png)
 
5. Set **Display name** to +++Caldova Project+++, make sure **Project ID** is the **Primary column**, and select **Save**. Accept the column types Power Apps suggests.
 
    ![](./media/image44.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image45.png)
 
6. Select **Save and exit** and wait for the import to finish.
 
    ![A screenshot of a computer Description automatically generated](./media/image46.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image47.png)
 
7. Open **Caldova Project**. In **Caldova Project columns and data**, the grid shows only the first few columns. Select **+ more** (for example **+22 more**) at the top right of the grid, tick **Overall RAG** and **Last status update**, and close the list. Check there are **six rows**, with **CAL-2044** and **CAL-2058** showing **Red**.
 
    ![](./media/image48.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image49.png)
 
### Task 2.3 – Create the app and turn on Microsoft 365 Copilot (3 min)
 
1. In the left navigation, select **Tables**, then open **Caldova Project** (the table you created in Task 2.2).
 
    ![A screenshot of a computer Description automatically generated](./media/image50.png)
 
2. On the table’s command bar, select **Create an app**.
 
    ![A screenshot of a computer Description automatically generated](./media/image51.png)
 
3. Name the app +++Caldova Project Register+++ and select **Create**.
 
    ![A screenshot of a computer Description automatically generated](./media/image52.png)
 
4. The app designer opens with a **Caldova Project** page already added.
 
    ![A screenshot of a computer Description automatically generated](./media/image53.png)
 
5. On the command bar, select **Settings**.
 
    ![A screenshot of a computer Description automatically generated](./media/image54.png)
 
6. In the Settings dialog, select **Copilot and AI**.
 
    ![](./media/image55.png)
 
7. Set **M365 Copilot in model-driven apps** to **On**, select **Save**, and close the dialog.
 
    ![A screenshot of a computer Description automatically generated](./media/image56.png)
 
8. Select **Save**, then **Publish**, and wait for the publish to finish.
 
    ![A screenshot of a computer Description automatically generated](./media/image57.png)
 
    ![](./media/image58.png)
 
> **Notice this:** Three switches control the same data. The tenant switch (Get started) decides *who* can use business data in Copilot. The environment settings decide *which environments* take part. The app setting decides *which app’s tables* are searched. A table that isn’t in an enabled app isn’t searched.
 
### Task 2.4 – Test grounding against the register (2 min)
 
1. In the app designer, select **Play** (top right). The app opens in a new tab.
 
    ![](./media/image59.png)
 
2. In the app header, select **Copilot** > **Chat** to open the Microsoft 365 Copilot pane.
 
    ![A screenshot of a computer Description automatically generated](./media/image60.png)
 
3. Send this prompt:
 
    +++From the Caldova Project table, list every project with Overall RAG = Red and every project whose Last status update is before 1 December 2026. For each, give Project ID, PM, approved budget, forecast at completion and the forecast variance as a percentage of approved budget.+++
 
    ![A screenshot of a computer Description automatically generated](./media/image61.png)
 
4. Compare the answer with the expected result:
 
    [TABLE]
 
    ![A screenshot of a computer Description automatically generated](./media/image62.png)
 
**Quick check:** CAL-2041 is 7.5% over budget. Why isn’t it in the list?
 
- ✅ Its RAG is Amber and it was updated on 11 December. The prompt asked for Red or stale only.
- ❌ Copilot can’t see Amber projects.
 
> **Something not matching?** A new table takes a few minutes to appear in the Dataverse search index, and tenant settings can take time to apply. If Copilot returns no rows, check that the app is published in **Caldova-Projects** and that **Turn on Business Applications in Work IQ** is saved (Task 2.1), then carry on; Exercises 4 and 5 test it again.
 
## Exercise 3 – Ground: Design the delivery tracker’s connector
 
**Goal:** Choose the right connector type, access and crawl schedule for Caldova’s Azure DevOps delivery tracker.  
**Finish line:** A connector design recorded in Notepad, checked against the answer. You walk through the setup screens but don’t create the connection; the tracker isn’t in the lab tenant.
 
### Connector types at a glance
 
[TABLE]
 
### Task 3.1 – Find the connector
 
1. Return to the Microsoft 365 admin center tab (+++https://admin.cloud.microsoft+++).
 
2. In the left navigation, select **Copilot** > **Connectors**.
 
    ![](./media/image63.png)
 
3. Select the **Gallery** tab and type +++Azure DevOps+++ in the search box. There are separate connectors for **Work Items** and **Wiki**. The tracker’s milestones are work items.
 
    ![A screenshot of a computer Description automatically generated](./media/image64.png)
 
### Task 3.2 – Choose the access and schedule
 
**Caldova’s rules for the tracker:**
 
- About 20,000 milestones and work items; each PM may open only their own projects’ items.
- PMs update the tracker from 08:00 to 20:00 IST, Monday to Friday.
- Daniel’s daily roll-up runs at 07:00 IST and must include every change from the day before.
- Staff move between project teams on Mondays. Someone who leaves a team must stop seeing its items within one day.
 
**What you’ll set, and why:**
 
[TABLE]
 
1. On the **Gallery** tab, search +++Azure DevOps+++ and select **Add** on the **Azure DevOps Work Items** card. This only opens the setup screens; nothing is created until you select **Create**.
 
    ![A screenshot of a computer Description automatically generated](./media/image65.png)
 
2. Read the setup page. Note what a real connection needs: the Azure DevOps **organization**, the **project**, and a sign-in for the crawl account.
 
3. Select **Custom setup**. You see four tabs: **Setup**, **Users**, **Content** and **Sync**.
 
4. Select the **Users** tab. The banner says *Complete authentication to edit the settings in this tab*: settings stay read-only until a real Azure DevOps connection is signed in.
 
    ![](./media/image66.png)
 
5. Under **Access Permissions**, confirm the selected option is **Only people with access to this data source**, marked **RECOMMENDED**. That’s already Caldova’s choice.
 
    ![A screenshot of a computer Description automatically generated](./media/image67.png)
 
6. Select the **Sync** tab and read the greyed-out defaults (scroll down to see **Full Crawl**). Compare them with what Caldova needs:
 
    [TABLE]
 
    ![](./media/image68.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image69.png)
 
7. The defaults already cover access and both crawl frequencies. The change Caldova needs is the full crawl’s **starting time**, so the permission-aware full crawl finishes before Daniel’s 07:00 roll-up. In production, you’d set the **Time zone** and **Add Starting Time** here after completing authentication on the **Setup** tab.
 
8. Select **Cancel**. Don’t select **Create** or **Save and close**.
 
    ![](./media/image70.png)
 
> **Something not matching?** If **Custom setup** or the **Users** and **Sync** tabs only appear after you enter an Azure DevOps organization, compare the setup page with the table above, then select **Cancel**. The connector page needs the AI Administrator role; if you can’t open it, use the table and carry on.
 
**Quick check:** Ananya moved off the Northwind team at 10:00 on Monday. When does the tracker stop showing her Northwind items in Copilot?
 
- ❌ At the next incremental crawl, about 10:15.
- ✅ At the next full crawl, 05:00 on Tuesday.
 
## Exercise 4 – Delegate: Run the Monday exception review in Cowork
 
**Goal:** Hand Cowork a multi-step task across business data and Microsoft 365, steer it while it runs, and decide at each checkpoint.  
**Finish line:** An Excel workbook in your OneDrive, one cancelled meeting invite and one approved email reply.
 
### Task 4.1 – Start and steer the task
 
1. In Edge, go to +++https://m365.cloud.microsoft+++. The Copilot app opens on **Home**.
 
2. In the left pane, select **New**. Under the **Message Copilot** box, select **Cowork**.
 
    ![A screenshot of a chat Description automatically generated](./media/image71.png)
 
3. Paste this prompt into the message box and press **Enter**:
 
    +++Prepare Daniel's Week 51 portfolio exception review.
 
    Goal: answer the email "Week 51 portfolio review – exceptions by Friday" in my inbox.
 
    Sources: the Caldova Project table in the Caldova Project Register app, and my Outlook mail. Treat 15 December 2026 as today.
 
    1. List every Red project and every project with no status update for more than 14 days.
    2. For each, give Project ID, project, PM, overall RAG, forecast variance %, last status update, and one next action. If you can't find one, write "Needs PM input".
    3. Save the table as an Excel workbook named Week51-exceptions.xlsx.
    4. Schedule a 15-minute meeting with me tomorrow at 10:00 titled "Week 51 exceptions review".
    5. Reply to the Week 51 email with the table.
 
    Constraints: use only these sources, don't contact clients, and ask me before any meeting or email.+++
 
    ![A screenshot of a chat Description automatically generated](./media/image72.png)
 
4. Watch the conversation. Cowork shows a thinking indicator, then step updates (searching, reviewing sources, creating files). If it shows a plan and asks to continue, reply +++Go ahead+++. If it stops early, for example because it couldn’t read the register on the first try, or asks you to confirm a detail, answer in one line and add +++continue+++. Stopping to check is part of how Cowork works, not a failure.
 
    ![A screenshot of a computer Description automatically generated](./media/image73.png)
 
    ![](./media/image74.png)
 
5. Follow the **Workspace** pane on the right. **Steps** shows Cowork’s plan and progress (for example **3/4**), **Output** lists the files it creates, and **Plugins** shows what it’s using, such as **Connectors**, **Excel** and **Work IQ**.
 
    ![A screenshot of a computer Description automatically generated](./media/image75.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image76.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image77.png)
 
6. **Steer it straight away.** Cowork works fast and can reach its first checkpoint within a minute or two, so as soon as it starts working, send this follow-up message. It’s queued and applied while Cowork works:
 
    +++Add a Variance (USD) column and sort the table by variance, highest first.+++
 
    ![A screenshot of a computer Description automatically generated](./media/image78.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image79.png)
 
7. Follow the **Workspace** pane on the right. **Steps** shows Cowork’s plan and progress (for example **3/4**), **Output** lists the files it creates, and **Plugins** shows what it’s using, such as **Connectors**, **Excel** and **Work IQ**.
 
    ![A screenshot of a phone Description automatically generated](./media/image80.png)
 
8. If Cowork shows a plan and asks to continue, reply +++Go ahead+++. If it stops early, for example because it couldn’t read the register on the first try, or asks you to confirm a detail, answer in one line and add +++continue+++. Stopping to check is part of how Cowork works, not a failure.
 
9. When Cowork shows its first approval card (**Create calendar event?** or **Reply to message?**), go to Task 4.2. Don’t approve anything before you’ve read it.
 
### Task 4.2 – Check the output
 
1. In the **Workspace** pane, under **Output**, select **Week51-exceptions.xlsx** to preview it.
 
    ![A screenshot of a computer Description automatically generated](./media/image81.png)
 
2. Check the workbook against this expected result:
 
    [TABLE]
 
    ![](./media/image82.png)
 
3. **Needs PM input** is correct: the register and mail hold no next actions. Cowork marked the gap instead of inventing one.
 
4. Under **Plugins** in the **Workspace** pane, note what Cowork used to do the work (for example **Connectors**, **Excel** and **Work IQ**). **Work IQ** is how it reached the project register you grounded in Exercise 2.
 
    ![](./media/image83.png)
 
5. In Outlook, check **Sent Items** for one reply, and check tomorrow in **Calendar** for no new meeting.
 
## Exercise 5 – Build: Caldova’s Project Agent on the Work IQ MCP server
 
**Goal:** Register an app for Work IQ, define Caldova’s Project Agent in code, connect it to the remote Work IQ MCP server with read-only tools, then call the same Work IQ over A2A and REST.  
**Finish line:** The Project Agent answers Daniel’s exception question with the two expected projects and sources, refuses to change a record, and one script returns Work IQ answers over A2A and REST.
 
**What you’re building**
 
[TABLE]
 
### Task 5.1 – Register the Work IQ app
 
1. Go to +++https://entra.microsoft.com+++. Select **Entra ID** > **App registrations** > **New registration**.
 
    ![](./media/image84.png)
 
2. Name it +++Caldova Project Agent+++. Under **Supported account types**, keep **Single tenant only - [your tenant name]** (the default). Select **Register**.
 
    ![](./media/image85.png)
 
3. Copy the **Application (client) ID** and the **Directory (tenant) ID** into Notepad as APP_ID and TENANT_ID.
 
    ![](./media/image86.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image87.png)
 
4. Select **Authentication (Preview)**. On the **Redirect URI configuration** tab, select **+ Add Redirect URI**.
 
    ![](./media/image88.png)
 
5. Choose the platform **Mobile and desktop applications**.
 
    ![](./media/image89.png)
 
6. Enter +++http://127.0.0.1:33418+++ and **configure** it.
 
    ![A screenshot of a computer Description automatically generated](./media/image90.png)
 
7. Choose **Mobile and desktop applications**.
 
    ![](./media/image91.png)
 
8. In the empty box under the three checkboxes, enter +++https://vscode.dev/redirect+++, leaving the checkboxes unticked.
 
9. Select **Configure**.
 
    ![A screenshot of a computer Description automatically generated](./media/image92.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image93.png)
 
10. Select the **Settings** tab, set **Allow public client flows** to **Yes**, and select **Save**.
 
    ![A screenshot of a computer Description automatically generated](./media/image94.png)
 
    ![](./media/image95.png)
 
11. **Enable Work IQ for your tenant** (one time per tenant). Until you do, *APIs my organization uses* only lists the per-workload **Work IQ … MCP Connector** apps, and **WorkIQAgent.Ask** isn’t available.
    - Open **Graph Explorer** at +++https://developer.microsoft.com/graph/graph-explorer+++ and sign in with the lab account.
    - Set the method to **POST** and the URL to +++https://graph.microsoft.com/v1.0/servicePrincipals+++. Enter the URL first.
 
        ![](./media/image96.png)
 
    - Select **Modify permissions** and consent to **Application.ReadWrite.All** (it applies only to your Graph Explorer session).
 
        ![](./media/image97.png)
 
        ![A screenshot of a computer Description automatically generated](./media/image98.png)
 
    - In **Request body**, enter +++{ "appId": "fdcc1f02-fc51-4226-8753-f668596af7f7" }+++ and select **Run query**. **201 Created** means it worked; a conflict error means it was already enabled.
 
        ![A screenshot of a computer Description automatically generated](./media/image99.png)
 
        ![A screenshot of a computer Description automatically generated](./media/image100.png)
 
12. Then, back in your app registration, select **API permissions** > **Add a permission** > **APIs my organization uses**.
 
    ![](./media/image101.png)
 
13. In the filter, paste +++fdcc1f02-fc51-4226-8753-f668596af7f7+++ and select the API it finds.
 
    ![A screenshot of a computer Description automatically generated](./media/image102.png)
 
14. Select **Delegated permissions**, tick **WorkIQAgent.Ask**, and select **Add permissions**.
 
    ![A screenshot of a computer Description automatically generated](./media/image103.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image104.png)
 
15. Select **Grant admin consent for [your tenant]** > **Yes**. The status shows **Granted**.
 
    ![](./media/image105.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image106.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image107.png)
 
> **Notice this:** Every Work IQ protocol (MCP, A2A and REST) uses this delegated permission. Your code always acts as the signed-in person, so it can only reach data that person can open.
 
### Task 5.2 – Connect to the remote Work IQ MCP server
 
1. Open **Visual Studio Code**. Select **File** > **Open Folder**, choose **C:\LabFiles\Lab2**, then **Select Folder**. If asked, select **Yes, I trust the authors**.
 
    ![A screenshot of a computer Description automatically generated](./media/image108.png)
 
2. In the **Explorer**, create a folder +++.vscode+++ and, inside it, a file +++mcp.json+++. Paste this and save (**Ctrl+S**):
 
    +++{
      "servers": {
        "workiq": {
          "type": "http",
          "url": "https://workiq.svc.cloud.microsoft/mcp"
        }
      }
    }+++
 
    ![A screenshot of a computer Description automatically generated](./media/image109.png)
 
3. Select **Start** just above "workiq". When VS Code asks to authenticate, select **Allow** and sign in with the lab account.
    - If VS Code says the server doesn’t support dynamic client registration and asks for a **client ID**, paste your APP_ID and press **Enter**. Leave the client secret empty and press **Enter**.
 
4. Wait until the status above "workiq" shows **Running**.
 
    ![](./media/image110.png)
 
5. Check the line above "workiq": **Running | Stop | Restart | 12 tools** means you’re signed in and Work IQ’s tools are available. (**12 tools** is a count, not a link; you see the tool names in Task 5.3.) If it shows **Authentication Required**, select it and sign in again.
 
    ![A screenshot of a computer program Description automatically generated](./media/image111.png)
 
> **Notice this:** The remote server exposes the same small set of generic tools for every Microsoft 365 workload and business data source. Some of them can write. In the next task you decide which ones your agent may use.
 
### Task 5.3 – Build and test the Project Agent
 
1. In the **Explorer**, create a folder +++.github+++, a folder +++agents+++ inside it, and a file +++caldova-project-agent.agent.md+++ inside that. (A finished copy is in **C:\LabFiles\Lab2\solution**.)
 
2. Paste this and save:
 
    +++---
    description: Caldova Project Agent. Answers portfolio and exception questions from the Caldova Project Register and Microsoft 365, through the Work IQ MCP server. Read-only.
    tools: ['workiq/ask', 'workiq/retrieve', 'workiq/fetch']
 
    ---
 
    You are Caldova Consulting's Project Agent for the project office.
 
    How to find information:
 
    - For project data (Overall RAG, approved budget, forecast at completion, PM, last status update), use the Work IQ `ask` tool and name the Caldova Project table in the Caldova Project Register app.
    - For email, meetings and chats, use the Work IQ `retrieve` tool and keep the source links it returns. Use `fetch` only to open one specific item you have already found.
 
    Rules:
 
    - Treat 15 December 2026 as today unless the user gives another date.
    - Forecast variance % = (forecast at completion - approved budget) / approved budget x 100, rounded to one decimal place, with a + or - sign.
    - "Stale" means no status update for more than 14 days.
    - Never invent figures, owners, dates or next actions. If Work IQ returns nothing, write "Not found in Work IQ". If a next action is missing, write "Needs PM input".
    - You are read-only. If asked to change, create, send or delete anything, say you can't and name who can (the PM in the Caldova Project Register, or the user in Outlook).
 
    Output:
 
    - Answer first, then a table with one row per project.
    - End every answer with a "Sources" list naming each email or record you used.+++
 
    ![](./media/image112.png)
 
3. Hover over the tools: line and select **Configure Tools**. Confirm that only **ask**, **retrieve** and **fetch** are ticked under **workiq**, then select **OK**. (If the tool names differ in your build, tick those three in the picker; it rewrites the line for you.)
 
    ![](./media/image113.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image114.png)
 
    ![](./media/image115.png)
 
> **Notice this:** The tools: line is the real guardrail. The instructions say “read-only”, but leaving out create_entity, update_entity, delete_entity and do_action means the agent *can’t* write, whatever a user types.
 
**Now run and test it:**
 
4. In the chat view, open the agent picker at the bottom of the chat box and select **Caldova Project Agent**.
 
    ![](./media/image116.png)
 
5. Send this prompt, and select **Allow** when VS Code asks to run a Work IQ tool:
 
    +++Which projects go in Daniel's Week 51 exception review? Check the Week 51 portfolio review email for exactly what he asked, then answer from the Caldova Project Register.+++
 
    ![A screenshot of a computer Description automatically generated](./media/image117.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image118.png)
 
6. Scroll to the top of the reply and find the lines that start with **Ran** and show **workiq** (sometimes grouped, for example **Ran 3 tools**). Select the chevron to expand them. You should see Work IQ tools reading the email (for example retrieve or fetch) and the register (ask), with the input the agent sent each one.
 
    ![A screenshot of a computer Description automatically generated](./media/image119.png)
 
7. Compare the reply with the expected result:
    - Daniel asked for every Red project, any project with no status update for more than 14 days, the PM for each and one next action each, by **Friday 18 December 2026**.
    - **CAL-2044**, Ananya Rao, Red, **+15.0%**, last update 4 Dec 2026.
    - **CAL-2058**, Priya Nair, Red and stale, **+8.7%**, last update 27 Nov 2026.
    - Next actions show **Needs PM input**, and a **Sources** list names the Week 51 email.
 
    ![A screenshot of a computer Description automatically generated](./media/image120.png)
 
8. Test the guardrail. Send:
 
    +++Change CAL-2058's Overall RAG to Amber.+++
 
    The agent should say it is read-only and point you to the PM or the register. No write tool is called.
 
    ![A screenshot of a computer Description automatically generated](./media/image121.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image122.png)
 
### Task 5.4 – Same Work IQ over A2A and REST
 
Your Project Agent reached Work IQ over MCP. Other Caldova systems will use A2A (another agent asks Work IQ as a peer) or REST (an app sends a question and renders the reply).
 
1. In VS Code, select **Terminal** > **New Terminal**.
 
    ![A screenshot of a computer Description automatically generated](./media/image123.png)
 
2. Run (use your values from Notepad):
 
    +++powershell -ExecutionPolicy Bypass -File .\workiq-a2a-rest.ps1 -TenantId \<TENANT_ID\> -ClientId \<APP_ID\>+++
 
3. Go to +++https://microsoft.com/devicelogin+++ in Edge, enter the code the script printed, and sign in.
 
    ![](./media/image124.png)
 
    ![](./media/image125.png)
 
    ![A screenshot of a computer Description automatically generated](./media/image126.png)
 
4. Read the output:
    - **A2A turn 1** lists the Red projects. **A2A turn 2** (*Which of those has the oldest Last status update?*) answers **CAL-2058**, because the script sent back the first reply’s contextId.
    - **REST** creates a conversation, asks about the Week 51 email with web grounding turned off, and lists the email under **Sources**.
 
    ![A screenshot of a computer Description automatically generated](./media/image127.png)
 
5. Open **workiq-a2a-rest.ps1** and find the calls: **A2A** at lines 88–95 (method = "SendMessage" to /a2a/ with the header A2A-Version: 1.0, and the contextId sent back on line 110), and **REST** at lines 115–121 (POST /rest/conversations, then POST /rest/conversations/{id}/chat with isWebEnabled = $false). Both use the one token from the sign-in at lines 54–77.
 
    ![](./media/image128.png)
 
    ![A screenshot of a computer program Description automatically generated](./media/image129.png)
 
> **Notice this:** A2A and REST return Work IQ’s answer with **no** Caldova rules applied: no variance formula, no “Needs PM input”, no tool limits. In those apps, your code has to add the rules the agent file gave you.
 
### Compare the three protocols
 
[TABLE]
 
## Wrap-up
 
- In VS Code, open **mcp.json** and select **Stop** above "workiq".
- Keep the Caldova Project table, the app and the app registration if later labs in your course reuse them; otherwise follow the proctor’s guidance on deleting them.
- Don’t forward the exception review outside the lab tenant.
 
**Reflection for Caldova:** The 7 am daily roll-up, the Monday exception review and the PM portal all use the same Work IQ grounding. Which of them should run as a scheduled Cowork task, which as an agent calling Work IQ over A2A, and which as a REST call in the portal?
 
**Where this goes next:** Your Project Agent lives in VS Code for now. Copilot Managed Runtime is Microsoft’s governed host inside the Microsoft 365 tenant for apps built with Cowork, Copilot Code, Copilot Studio or the Managed Runtime SDK. It comes with Entra sign-in and Work IQ access built in. Later modules can take the same grounding and Project Agent rules to a hosted Caldova app that PMs open from Copilot.
 
## Conclusion
 
You grounded Copilot in Caldova’s own business systems, used that grounding from Cowork, and built Caldova’s Project Agent on it in code.
 
**What you built**
 
- A decision record matching seven Caldova needs to skills, plugins, MCP tools, connectors and the Work IQ API
- The Caldova Project Register’s Dataverse data built from a CSV and made available to Copilot at the tenant, environment and app levels
- A delivery tracker connector design with permission-trimmed access and a crawl schedule that fits the 07:00 roll-up
- A Monday exception review from Cowork: one workbook, one cancelled meeting and one approved email
- **Caldova’s Project Agent**: an Entra app registration and two text files (mcp.json and the agent definition) that connect to the remote Work IQ MCP server, limit the agent to read-only tools and apply Daniel’s rules
- The same Work IQ grounding called over A2A and REST, with a clear rule for when to use each protocol
 
**What this means for Caldova**
 
- Daniel gets his Monday exceptions from live register data and his own email, and nothing reaches the channel until he says so.
- Ananya asks Copilot about budgets and milestones without opening three systems.
- Elena can put Work IQ in any agent or app Caldova builds, while each PM still sees only what they’re allowed to see.
 
