# Lab 1 – Get to know Cowork with Caldova Consulting

## Lab overview

**Description:** In this lab you hand three pieces of project office work to Cowork. You turn a PDF report into an Outlook draft. You turn a project list in SharePoint into an interactive dashboard and an email. Then you turn what the dashboard shows into a recovery plan in Planner.

**Why it matters:** Chat answers you. Cowork does the work. You describe the result you want, Cowork works through the steps, and you get something finished to review. Judge a Cowork task by whether the work got done, not by how good the reply reads.

| **Day** | **Level** | **Persona** | **Duration** | **Tools** |
|---|---|---|---|---|
| 1 | 200 | Business user | 45 minutes | Cowork, Outlook, SharePoint, Planner |

## What you will learn

By the end of this lab you will be able to:

- Give Cowork a document and get a real Outlook draft back.
- Have Cowork find a file in SharePoint and build an interactive dashboard from it.
- Have Cowork create a plan with dated tasks in Planner, and approve the access it needs.
- Explain how delegating work to Cowork differs from chatting.

## Lab scenario

**Caldova Consulting**’s project office has 25 project managers who run about 600 client projects. Project lists sit in SharePoint and Excel, milestones in a delivery tracker, budgets in Dynamics 365 Project Operations, and status in emails and meeting notes.

**Ananya**, a Project Manager, tracks 40 client projects. She loses a day every week to status reports and spots risks too late. **Daniel**, Head of the Project Office, wants one consistent way to see, report and act on every project.

You are **Elena**, the Copilot Platform Engineer. Later in this course you extend Cowork for the project office. First, you try Cowork as it comes, on three tasks that Ananya and Daniel do by hand today.

| **Exercise** | **What you do** | **Caldova challenge** | **Minutes** |
|---|---|---|---|
| 1 | Draft an email to Daniel from the project office report | A day lost every week to status reports | 10 |
| 2 | Build a project status dashboard from SharePoint and draft the summary email | Projects are tracked in many places, and every project manager reports differently | 20 |
| 3 | Build a recovery plan in Planner and find the immediate actions | Risks are spotted too late | 15 |

## Lab prerequisites

**Your lab files**

| **File** | **Used in** | **What it is** |
|---|---|---|
| Caldova_Project_Office_Report_2026.pdf | Exercise 1 | The project office’s yearly performance report. Recommendations R1 to R8 are in Section 10. |
| Caldova_Project_List_2026.xlsx | Exercises 2 and 3 | The list of all 600 client projects, with status, dates, budget and project manager. |

**Before you start, check that:**

- ☐ You are signed in to Microsoft 365 with your lab account, which has Copilot and Cowork.
- ☐ **Caldova_Project_Office_Report_2026.pdf** is on your computer.
- ☐ **Caldova_Project_List_2026.xlsx** is in a SharePoint document library or OneDrive folder that your lab account can open.
- ☐ Outlook and Planner are open for the same account.

> **Important:** Upload the project list well before the lab starts. Cowork finds files through search, and a new file can take some time to appear.

## Exercise 1: Draft an email from the project office report

**Scenario:** Daniel needs to know the most urgent problems in the project office report. Today, a project manager reads the report and writes the email by hand. You give the job to Cowork, then review the draft.

### Task 1: Open Cowork

1. Go to +++https://m365.cloud.microsoft/chat/?auth=2&home=1+++.

2. Select **Cowork** on the **Chat / Cowork** toggle in the message box.

    ![Select Cowork on the Chat / Cowork toggle](./media/image1.png)

Look around before you type. The message box reads **Start a task**, not “ask me anything”. You are handing over a piece of work.

### Task 2: Upload the report and delegate the email

1. Select **+** next to the message box, then **Upload images and files** (PDF, Word, Excel, images).

    ![Select + then Upload images and files](./media/image2.png)

2. Select **Caldova_Project_Office_Report_2026.pdf**. Wait until the PDF appears above the message box.

3. Paste this prompt and select **Send**:

    +++Create a draft email in my Outlook mailbox addressed to Daniel, Head of the Project Office, summarizing the five most urgent issues from the attached project office performance report. Use the Outlook draft tool — do not just write the email text in chat.

    For each issue, include in one short bullet: the symptom, the root cause, the estimated financial impact, and the matching recommendation (Section 10 R-number).

    Address the email "Hi Daniel," and sign it from "The Project Office Team". Keep the total email under 400 words. Use the PDF as the only source.+++

    ![The PDF and the prompt in the message box, then Send](./media/image3.png)

> **Tip:** Uploading is not the only way to give Cowork a file. While typing a prompt, press **#** to pick a file from OneDrive. In Exercise 2, Cowork finds the file itself.

### Task 3: Watch Cowork work

Cowork runs this as a task with several steps, usually in 2–3 minutes. Watch for:

1. Progress updates, such as **Preparing to work with email** and a step that reads the report.

    ![Cowork's progress updates](./media/image4.png)

2. A draft card that says **Saved to drafts**.

    ![The Saved to drafts card](./media/image5.png)

3. A summary in chat that says where the draft was saved and whether Cowork found the recipient.

    ![Cowork's summary of the saved draft](./media/image6.png)

    > **Note:** If Daniel isn’t in your lab tenant’s directory, Cowork says so and leaves the **To** line blank instead of guessing an address. That is the expected, safe behavior. Add a recipient in Outlook, or change the name in the prompt to a colleague who exists. If Cowork picks a different Daniel, correct the **To** line.

4. Select **Open in Outlook** on the draft card.

    ![Open in Outlook on the draft card](./media/image7.png)

> **Note:** When a prompt is clear and specific, Cowork rarely asks questions. It just acts.

### Task 4: Check the draft in Outlook

1. The draft opens marked **\[Draft\]** with the note **This message hasn’t been sent**.

    ![The draft is marked Draft and unsent](./media/image8.png)

2. You can also get there from Outlook. Open the app launcher (the 3×3 icon at the top left) and select **Outlook**. If a **Your privacy matters** prompt appears, select **Continue**.

    ![Open the app launcher, then Outlook](./media/image9.png)

3. Open the **Drafts** folder and open the newest draft. Its subject mentions the project office report. The exact wording varies.

    ![Open Drafts, then the newest draft](./media/image10.png)

4. Check the draft:
    - ☐ **Greeting:** “Hi Daniel,”
    - ☐ **Body:** five bullets, each with the symptom, root cause, financial impact and an R-number
    - ☐ **Sign-off:** “The Project Office Team”
    - ☐ **Length:** under 400 words
    - ☐ **Recipient:** Daniel, if he exists in your directory

    ![The greeting, bullets and sign-off in the draft](./media/image11.png)

    **Answer key: the five issues to expect**

    | **Issue** | **Financial impact** | **Recommendation** | **Report section** |
    |---|---|---|---|
    | Status reports take a day a week | \$598,000 | R1 | Section 4 |
    | Risks are found late (the client raised 72 first) | \$486,000 | R3 | Section 6 |
    | Decisions are typed twice and go missing | \$214,000 | R5 | Section 7 |
    | Project managers use 11 report formats | \$125,040 | R4 | Section 5 |
    | Project data is spread across systems | \$112,125 | R2 | Section 3 |

    The order can vary. R6, R7 and R8 are lower priority in the report, so they should not replace any of these five.

5. Leave it as a draft, or delete it. **Don’t send it.**

    ![The draft in the Drafts folder](./media/image12.png)

## Exercise 2: Build a project status dashboard and draft the summary

**Scenario:** The list of all 600 client projects lives somewhere in SharePoint. Every project manager reports status differently, and Daniel wants one view he can trust. You give Cowork the whole chain in one prompt: find, extract, build and draft. The email goes to **ODL User**, the lab’s training account, so you can check it yourself.

### Task 1: Start a new task and choose the model

1. In Cowork, select **New** in the left pane, so this doesn’t continue the Exercise 1 conversation.

    ![Select New in the left pane](./media/image13.png)

2. Open the model picker in the message box. It shows **Auto Medium** by default.

    ![Open the model picker](./media/image14.png)

3. In the picker, select the forward arrow next to the model name to see the other models enabled in Cowork.

    ![Select the forward arrow in the model picker](./media/image15.png)

4. Select **Claude**, then **Opus 5.5**.

    ![Select Claude, then Opus 5.5](./media/image16.png)

> **Important:** Cowork writes the dashboard code itself, so the model affects the result. Opus 5.5 has produced dashboards with cross-filtering charts and a detail table. Auto has produced a dashboard with filters only and no table.

### Task 2: Delegate the chain

1. Check that the message box shows **Opus 5.5 Medium**.

    ![Opus 5.5 Medium in the message box](./media/image17.png)

2. Paste this prompt and select **Send**:

    +++Find the Caldova project list excel document in the document library and create an interactive html dashboard highlighting project status by go-live month, region, service line, and project manager. Draft an email to ODL User with a summary of the data and attach the project status graphic from the dashboard to the email.+++

    ![The dashboard prompt, then Send](./media/image18.png)

> **Note:** The prompt has no file path, site name or steps. You named a result and a recipient. Finding the workbook and designing the charts is Cowork’s job.

### Task 3: Watch the run

1. Watch the progress steps. Cowork uses **Work IQ** and **SharePoint** to find the project list, reads the data, builds the dashboard in **HTML**, then drafts the email. The **Workspace** panel on the right lists the references (the workbook) and the plugins in use.

    ![The progress steps and the Workspace panel](./media/image19.png)

2. Review the plugins and references used to build your dashboard in the **Workspace** panel.

    ![Plugins and references in the Workspace panel](./media/image20.png)

3. **While Cowork is still drafting the email, select the dashboard.** Use the HTML file card, or the file under **Output**. You are reading finished work while Cowork does the next piece.

    ![The HTML file card and the Output list](./media/image21.png)

4. Explore the dashboard. Expect filters (region, service line, project manager, go-live month), headline numbers, charts that filter each other and a detail table. Try a filter, then select one bar and watch the other charts redraw.

    ![The dashboard filters and headline numbers](./media/image22.png)

    ![The dashboard charts and detail table](./media/image23.png)

5. Read the line under or beside the dashboard title. It names its source, for example **Source: Caldova_Project_List_2026.xlsx**. That confirms Cowork found the right workbook.

    ![The source line under the dashboard title](./media/image24.png)

6. Find the weakest service line. **Cloud Migration** should stand out, with 40.0% of its projects on track. You use this in Exercise 3.

> **Note:** Layout, chart types and the choice of headline tiles differ on every run. The figures themselves should not.

### Task 4: Check the draft

1. Open the email preview. It names the workbook and says the project status graphic is attached.

    ![The email preview names the workbook](./media/image25.png)

2. In Outlook, open **Drafts** (under your mailbox) and open the new draft.

    ![Open Drafts in Outlook](./media/image26.png)

    ![The new draft in the Drafts folder](./media/image27.png)

3. Check:
    - ☐ The **recipient** is **ODL User** (your training account).
    - ☐ The **body** has a written summary, not just a chart.
    - ☐ The **project status graphic** from the dashboard is attached and opens in preview.

    ![The recipient and the attached project status graphic](./media/image28.png)

4. Pick one number from the email and check it against the workbook in SharePoint. The dashboard and the email come from the same data, so a mismatch means something went wrong earlier in the run.

    **Answer key: figures to check against**

    | **Measure** | **Expected value** |
    |---|---|
    | All projects | 600 projects, run by 25 project managers |
    | Status | 380 on track (63.3%), 147 at risk, 73 off track |
    | Weakest service line | Cloud Migration: 52 of 130 on track (40.0%) |
    | Weakest region | East: 73 of 131 on track (55.7%) |
    | Busiest go-live month | March 2027: 104 projects |
    | Largest workload | Portfolios range from 14 to 40 projects |
    | Risks first raised by the client | 72 first raised by the client |

5. Leave it as a draft.

    ![The draft in the Drafts folder](./media/image29.png)

6. Back in Cowork, scroll to the end of the response and select **Sources** to see the files Cowork used.

    ![Select Sources to see the files Cowork used](./media/image30.png)

## Exercise 3: Build a recovery plan in Planner and set priorities

**Scenario:** The dashboard showed that Cloud Migration is the weakest service line. Most of its projects are at risk or off track, and clients often spot the risks first. The project managers need a recovery plan that finishes in three months. Cowork writes the plan and the tasks, then tells you what to do first.

> **Important:** Exercises 1 and 2 stopped at a draft. This one doesn’t. Planner tasks exist as soon as Cowork writes them.

### Task 1: Go back to the Exercise 2 session

1. In Cowork, open the **session** from Exercise 2 in the left pane and continue in it.

2. That session already holds the project data, the dashboard and Cowork’s conclusions, so you don’t need to attach or explain anything again.

### Task 2: Delegate the recovery plan

1. Paste this prompt and select **Send**:

    +++I want to build a recovery plan for our weak Cloud Migration projects. Create a short project recovery plan with my name in Planner that our project managers can use to bring these projects back on track, spot risks earlier and report status the same way. Let's design a plan to complete the recovery three months from now.+++

    ![The recovery plan prompt, then Send](./media/image31.png)

    ![Cowork starts planning the recovery](./media/image32.png)

2. When the **Use Microsoft Graph?** card appears, read it, open the arrow on the **Approve** button and choose **Always allow**.

    ![The Approve arrow on the Use Microsoft Graph card](./media/image33.png)

3. The **Workspace** panel now shows **Use Microsoft Graph** under **Always allowed**.

    ![Use Microsoft Graph under Always allowed](./media/image34.png)

> **Important:** This is the permission boundary. Reading files and drafting mail needed no extra approval. Writing to Planner does. **Approve** allows one call only, and building the plan takes dozens. **Always allow** applies to every later Microsoft Graph call in this conversation.

> **Note:** “With my name in Planner” keeps your plan separate from everyone else’s in a shared tenant.

### Task 3: Review the plan in Planner

1. Open the app launcher and select **More apps**.

    ![Select More apps in the app launcher](./media/image35.png)

2. Select **Planner**.

    ![Select Planner](./media/image36.png)

3. Select **My plans** (not My tasks) and open the plan Cowork created. Its name combines the recovery plan with your username. Switch to **Grid** view and look at the **Bucket** column.

    ![My plans, Grid view and the Bucket column](./media/image37.png)

4. Check the buckets, which group the tasks into phases. Then check that the due dates work back from the completion date.

    ![The Bucket and due date columns](./media/image38.png)

> **Note:** **My tasks** shows only tasks that are assigned to you and already indexed, so it is often still empty at this point, even when the plan exists.

### Task 4: Ask for the immediate actions

1. Go back to Cowork and open the same session.

2. Paste this prompt and select **Send**:

    +++What are the 3 immediate actions to be taken care of?+++

    ![The immediate actions prompt, then Send](./media/image39.png)

3. Check that Cowork returns the three nearest actions in the recovery plan and explains how they depend on each other. Names and dates vary, because Cowork uses today’s date and the plan it created.

    ![Cowork lists the immediate actions and their dependencies](./media/image40.png)

## Checkpoint

- ☐ An unsent Outlook draft for Daniel with five issue bullets, signed “The Project Office Team”.
- ☐ An interactive dashboard that names the project list as its source, with working filters.
- ☐ A second unsent draft to ODL User with a written summary and the project status graphic attached.
- ☐ A Planner plan with your name on it, phase buckets and dated tasks.
- ☐ Cowork’s three immediate actions, with their dependencies explained.

## If you get stuck

| **Problem** | **What to do** |
|---|---|
| Cowork can’t find Daniel | Check the directory. If he isn’t in your lab tenant, change the name in the prompt to a colleague who exists, or add the recipient in Outlook. |
| Cowork writes the email in chat instead of creating a draft | Keep the sentence “Use the Outlook draft tool — do not just write the email text in chat” in the prompt, then send it again. |
| Cowork can’t find the project list | Check that **Caldova_Project_List_2026.xlsx** is in a SharePoint library or OneDrive folder your account can open. If it was uploaded recently, wait and try again. |
| Cowork uses a different workbook | Start a new task and add the full file name to the prompt. |
| The attached PDF won’t open or looks empty | You picked a **.\_** macOS metadata file. Attach the file without the **.\_** prefix. |
| The dashboard has filters but no charts or table | Check that you chose **Claude**, then **Opus 5.5**, before sending. Start a new task and send the prompt again. |
| My tasks in Planner is empty | Use **My plans** and open the plan. |
| The Microsoft Graph card keeps asking for every call | Use the arrow on **Approve** and choose **Always allow**. |

## Key takeaways

- **Delegate, don’t converse.** Three instructions produced an Outlook draft, a working dashboard and a project plan.
- **Cowork finds its own inputs.** You never said where the project list lived.
- **Context carries between tasks.** Exercise 3 built on Exercise 2 without repeating anything.
- **Know where the review point is.** Emails waited as drafts. Planner tasks didn’t, and the Microsoft Graph approval was the only checkpoint.
- **There is still a gap.** Here Cowork worked from one report and one workbook. The rest of the course connects it to Caldova’s other project data.

## Clean-up

- ☐ Delete the two lab drafts in Outlook, or leave them unsent.
- ☐ Optionally, delete the lab plan in Planner after the session.
