# Lab 1 — Get to know Cowork

> **Day 1 · Lab 1 of 6** · [All labs](../README.md) · [Lab 2 →](../lab-02-build-a-skill/README.md)

| Day | Level | Persona | Duration | Tool |
|-----|-------|---------|----------|------|
| 1 | 200 | Business user | 45 minutes | Cowork, Outlook, SharePoint, Planner |

**Objective.** Delegate three tasks to Cowork: turn a PDF into an Outlook draft, turn a SharePoint workbook into an interactive dashboard plus email, and turn the dashboard's findings into a Planner campaign. Then explain how delegating differs from chatting.

**Why it matters.** Chat answers you; Cowork does the work. You hand over an outcome, Cowork works through the steps, and you get back something finished to review. Judge a Cowork task by whether the thing actually got done, not by how good the reply reads.

## Before you start

- [ ] Signed in to Microsoft 365 with your lab account, which has Copilot and Cowork.
- [ ] [Contoso_Grand_Hotel_Performance_Report.pdf](https://github.com/microsoft/mcs-labs/raw/main/labs/agent-builder-m365/Contoso_Grand_Hotel_Performance_Report.pdf) downloaded to your machine.
- [ ] Outlook and Planner open for the same account.

| Exercise | What you do | Minutes |
|----------|-------------|---------|
| 1 | Draft an executive email from a PDF report | 10 |
| 2 | Build an interactive sales dashboard from SharePoint and draft the summary email | 20 |
| 3 | Build a sales campaign in Planner and identify immediate actions | 15 |

---

## Exercise 1 — Draft an executive email from a PDF report (10 min)

**Scenario.** You're an operations lead at the Contoso Grand Hotel. You need to brief your colleague Dewain on the most pressing issues from the annual performance report. Cowork extracts the key facts and drafts the email; you review it.

### Step 1.1 — Open Cowork

1. Go to <https://m365.cloud.microsoft/chat/?auth=2&home=1>.
2. Select **Cowork** on the **Chat / Cowork** toggle in the message box.

   ![Select Cowork on the Chat / Cowork toggle](images/lab01-01.png)

Before typing, look around. The message box reads **Start a task…**, not "ask me anything": you're handing over an outcome.

### Step 1.2 — Upload the report and delegate the email

1. Select **+** next to the message box, then **Upload images and files** (PDF, Word, Excel, images).

   ![Select + then Upload images and files](images/lab01-02.png)

2. Select `Contoso_Grand_Hotel_Performance_Report.pdf`. Wait until the PDF appears as a chip above the message box.
3. Paste this prompt and select **Send**:

   ```text
   Create a draft email in my Outlook mailbox addressed to Dewain Robinson summarizing the five most urgent operational issues from the attached hotel performance report. Use the Outlook draft tool — do not just write the email text in chat.

   For each issue, include in one short bullet: the symptom, the root cause, the estimated financial impact, and the matching recommendation (Section 16 R-number).

   Address the email "Hi Dewain," and sign it from "The Operations Team". Keep the total email under 400 words. Use the PDF as the only source.
   ```

   ![The PDF chip and the prompt, then Send](images/lab01-03.png)

> [!TIP]
> Uploading isn't the only way to give Cowork a file. While typing a prompt, press `#` to pick a file from OneDrive. In Exercise 2, Cowork finds the file itself.

### Step 1.3 — Watch Cowork work

Cowork runs this as a multi-step task, usually in 2–3 minutes. Watch for:

1. Progress updates such as *Preparing to work with email*, *Reading the hotel performance report* and *Drafting email in Outlook*.

   ![Cowork's progress updates](images/lab01-04.png)

2. A draft card that says **Saved to drafts**.

   ![The Saved to drafts card](images/lab01-05.png)

3. A summary in chat that says where the draft was saved and whether the recipient resolved.

   ![Cowork's summary of the saved draft](images/lab01-06.png)

   > [!NOTE]
   > If Dewain Robinson isn't in your lab tenant's directory, Cowork says so and leaves the **To** line blank rather than guessing an address (as in the screenshot). That's the expected, safe behaviour. Add a recipient in Outlook, or change the name in the prompt to a colleague who exists.

4. Select **Open in Outlook** on the draft card.

   ![Open in Outlook on the draft card](images/lab01-07.png)

> [!NOTE]
> When a prompt is clear and specific, Cowork rarely asks clarifying questions; it just acts.

### Step 1.4 — Verify the draft in Outlook

1. The draft opens marked **[Draft]** with the note *This message hasn't been sent*.

   ![The draft is marked Draft and unsent](images/lab01-08.png)

2. You can also reach it from Outlook directly: open the app launcher (the 3×3 "waffle" icon at the top left) and select **Outlook**. If a **Your privacy matters** prompt appears, select **Continue**.

   ![Open the app launcher, then Outlook](images/lab01-09.png)

3. Open the **Drafts** folder and open the newest draft. Its subject mentions the Contoso Grand Hotel report; the exact wording varies.

   ![Open Drafts, then the newest draft](images/lab01-10.png)

4. Check the draft:
   - [ ] **Greeting:** "Hi Dewain,"
   - [ ] **Body:** five bullets, each with symptom, root cause, financial impact and an R-number recommendation
   - [ ] **Sign-off:** "The Operations Team"
   - [ ] **Length:** about 300–400 words
   - [ ] **Recipient:** Dewain Robinson as a contact pill, if he exists in your directory

   ![The greeting and the sign-off in the draft](images/lab01-11.png)

5. Leave it as a draft, or delete it. **Don't send it.**

   ![The draft in the Drafts folder](images/lab01-12.png)

> [!NOTE]
> Cowork adds a **Sent by Copilot Cowork** footer to drafts it creates. You can delete that line before sending.
>
> ![The Sent by Copilot Cowork footer](images/lab01-13.png)

---

## Exercise 2 — Build an interactive sales dashboard and draft the summary (20 min)

**Scenario.** You're a sales operations analyst. The sales tracker lives somewhere in SharePoint, and you need a readable summary with a sales visual. You delegate the whole chain (find, extract, build, draft) in one prompt. The email goes to **ODL User**, the lab's training account, so you can check it yourself.

### Step 2.1 — Start a new task and choose the model

1. In Cowork, select **New** in the left navigation pane, so this doesn't continue the Exercise 1 conversation.

   ![Select New in the left pane](images/lab01-14.png)

2. Open the model picker in the message box. It shows **Auto Medium** by default.

   ![Open the model picker](images/lab01-15.png)

3. In the picker, select the forward arrow next to the model name to see the other models enabled in Cowork.

   ![Select the forward arrow in the model picker](images/lab01-16.png)

4. Select **Claude**, then **Opus 5.5**.

   ![Select Claude, then Opus 5.5](images/lab01-17.png)

> [!IMPORTANT]
> Cowork writes the dashboard code itself, so the model affects the result. On Opus 5.5 the dashboard has cross-filtering charts and a detail table. On Auto, the same prompt has produced a filters-only dashboard with no table.

### Step 2.2 — Delegate the chain

1. Check that the message box shows **Opus 5.5 Medium**.
2. Paste this prompt and select **Send**:

   ```text
   Find the sales tracker excel document in the document library and create an interactive html dashboard highlighting the sales by month, region, product line, and sales rep. Draft an email to ODL User with a summary of the data and attach the sales graphic from the dashboard to the email.
   ```

   ![Opus 5.5 Medium selected, then Send](images/lab01-18.png)

> [!NOTE]
> The prompt has no file path, site name or steps. You named an outcome and a recipient; finding the workbook and designing the charts is Cowork's job.

### Step 2.3 — Observe the run

1. Watch the trace. Cowork uses **Work IQ** and **SharePoint** to find the tracker, opens and extracts the data, builds the dashboard in **HTML**, then drafts the email. The **Workspace** panel on the right lists the references (the workbook) and the plugins and connectors in use.

   ![The trace and the Workspace references and plugins](images/lab01-19.png)

2. If Cowork asks for approval, read the card, then **Approve** or **Skip**.

   ![Cowork reads the sales tracker](images/lab01-20.png)

3. Review the connectors, plugins and references used to build your dashboard in the Workspace panel.

   ![Plugins and connectors in the Workspace panel](images/lab01-21.png)

4. **While the email is still being drafted, select the dashboard** (the HTML file card, or the file under **Output**). You're reading a finished artifact while the agent works on the next one.

   ![The HTML file card and the Output list](images/lab01-22.png)

   ![All three outputs listed under Output](images/lab01-23.png)

5. Explore the dashboard: dropdown filters (region, product line, sales rep, period), KPI tiles, cross-filtering charts and a detail table. Try a filter, then select one bar and watch the other charts redraw.

   ![The dashboard filters and a selected bar](images/lab01-24.png)

6. Read the line under the dashboard title. It names its source, for example *Source: Sales_Tracker_2026.xlsx*. That confirms Cowork found and read the right workbook.

> [!NOTE]
> Layout, chart types and tiles differ on every run.

### Step 2.4 — Verify the draft

1. Open the email preview: it names the workbook and says the sales graphic is attached.

   ![The email body names the workbook](images/lab01-25.png)

2. In Outlook, open **Drafts** (under your mailbox) and open the new draft.

   ![Open Drafts, then the new draft](images/lab01-26.png)

3. Check:
   - [ ] **Recipient** is **ODL User** (your training account) as a contact pill.
   - [ ] The **body** has a written summary, not just a chart.
   - [ ] The **sales graphic** from the dashboard is attached and can be previewed.

   ![The recipient pill and the attached sales graphic](images/lab01-27.png)

4. Pick one number from the email and check it against the workbook in SharePoint. The dashboard and email come from the same extraction, so a mismatch means something went wrong earlier in the run.
5. Leave it as a draft.

   ![The draft in the Drafts list](images/lab01-28.png)

   ![The draft open in the reading pane](images/lab01-29.png)

6. Back in Cowork, scroll to the end of the response and select **Sources** to see the files Cowork used.

   ![Select Sources to open the Sources panel](images/lab01-30.png)

---

## Exercise 3 — Build a sales campaign in Planner and prioritize (15 min)

**Scenario.** The dashboard showed home appliances lagging. Your reps need a campaign that launches in three months. Cowork writes the plan and the tasks, then tells you what to do first.

> [!IMPORTANT]
> Exercises 1 and 2 stopped at a draft. This one doesn't: Planner tasks exist as soon as Cowork writes them.

### Step 3.1 — Resume the Exercise 2 session

1. In Cowork, open the **session** from Exercise 2 in the left rail and continue in it.
2. Resuming matters: that session already holds the extracted data, the dashboard and Cowork's conclusions, so you don't need to re-attach or re-explain anything.

### Step 3.2 — Delegate the campaign plan

1. Paste this prompt and select **Send**:

   ```text
   I want to build a sales campaign to shore up the weak home appliances business. Create a short sales campaign with my name in Planner that our sales reps can use to boost sales around home appliances. Let's design a plan to launch the campaign three months from now.
   ```

   ![Paste the campaign prompt and select Send](images/lab01-31.png)

   ![Cowork starts planning the campaign](images/lab01-32.png)

2. When the **Use Microsoft Graph?** card appears, read it, open the arrow on the **Approve** button and choose **Always allow**.

   ![The Approve dropdown on the Microsoft Graph card](images/lab01-33.png)

3. The Workspace panel now shows **Always allowed: Use Microsoft Graph**.

   ![Always allowed: Use Microsoft Graph](images/lab01-34.png)

> [!IMPORTANT]
> This is the permission boundary. Reading files and drafting mail needed no extra consent; writing to Planner does. Plain **Approve** allows one call only, and building the plan takes dozens. **Always allow** applies to every later Graph call in this conversation.

> [!NOTE]
> "With my name in Planner" keeps your plan separate from everyone else's in a shared tenant.

### Step 3.3 — Review the plan in Planner

1. Open the app launcher and select **More apps**.

   ![Select More apps in the app launcher](images/lab01-35.png)

2. Select **Planner**.

   ![Select Planner](images/lab01-36.png)

3. Select **My plans** (not My tasks) and open the plan Cowork created. Its name combines the campaign with your username. Switch to **Grid** view and look at the **Bucket** column.

   ![My plans, Grid view and the Bucket column](images/lab01-37.png)

4. Check the phase buckets and the due dates working back from the launch.

   ![The Due and Bucket columns](images/lab01-38.png)

> [!NOTE]
> **My tasks** shows only tasks assigned to you that have been indexed, so it's often still empty at this point even when the plan exists.

### Step 3.4 — Ask for the immediate actions

1. Go back to Cowork and open the same session.
2. Paste this prompt and select **Send**:

   ```text
   What are the 3 immediate actions to be taken care of?
   ```

   ![Paste the prompt and select Send](images/lab01-39.png)

3. Check that Cowork returns the three nearest campaign actions and explains the dependencies between them. Names and dates vary, because Cowork uses today's date and the plan it created.

   ![Cowork lists the campaign stages and next actions](images/lab01-40.png)

---

## Checkpoint

- [ ] An Outlook draft for Dewain with five issue bullets, signed "The Operations Team", unsent.
- [ ] An interactive dashboard that names the sales tracker as its source, with working filters.
- [ ] A second Outlook draft to ODL User with a written summary and the sales graphic attached, unsent.
- [ ] A Planner plan with your name on it, phase buckets and dated tasks.
- [ ] Cowork's three immediate actions, with dependencies explained.

## If you get stuck

| Problem | What to do |
|---------|------------|
| Dewain Robinson doesn't resolve | Check the directory. If he isn't in your lab tenant, change the name in the prompt to a colleague who exists, or add the recipient in Outlook. |
| Cowork writes the email in chat instead of creating a draft | Keep the sentence "Use the Outlook draft tool — do not just write the email text in chat" in the prompt, then resend. |
| Cowork can't find the sales tracker | Check that the sales tracker workbook is in a SharePoint library or OneDrive folder your account can open. Ask the facilitator to confirm the lab setup. |
| The attached PDF won't open or looks empty | You picked a `._` macOS metadata file. Attach the file without the `._` prefix. |
| The dashboard has filters but no charts or table | Check that you chose **Claude → Opus 5.5** before sending. Start a new task and resend. |
| My tasks in Planner is empty | Use **My plans** and open the plan. |
| The Graph card keeps asking for every call | Use the arrow on **Approve** and choose **Always allow**. |

## Key takeaways

- **Delegate, don't converse.** Three instructions produced an Outlook draft, a working dashboard and a project plan.
- **Cowork finds its own inputs.** You never said where the workbook lived.
- **Context carries between tasks.** Exercise 3 built on Exercise 2 without restating anything.
- **Know where the review gate is.** Emails waited as drafts; Planner tasks didn't, and the Graph consent was the only checkpoint.

## Clean-up

- [ ] Delete the two lab drafts in Outlook, or leave them unsent.
- [ ] Optionally delete the lab plan in Planner after the session.

## Sources

- Microsoft lab "Cowork Hands-On" ([microsoft/mcs-labs](https://github.com/microsoft/mcs-labs), `labs/cowork-hands-on`): steps, prompts and screenshots
