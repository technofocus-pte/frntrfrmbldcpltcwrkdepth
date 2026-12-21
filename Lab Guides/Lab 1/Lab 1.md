# Lab 1 – Share Caldova’s project status review skill with the team as a Cowork agent

# Lab Overview

**Description:** Caldova Consulting's operations team prepares the same executive briefing again and again from a client's annual performance report. In this lab you package that workflow as a declarative agent the whole team can use. Using Agent Builder in Microsoft Copilot, you create the Caldova Operations agent, upload a reusable skill, add the client's performance report as knowledge, and test that the agent produces an accurate, evidence-backed briefing without sending anything on its own. Finally, you share the agent with a teammate and confirm they can run the same workflow in a fresh conversation. An optional exercise shows developers how to build the same agent from code with Microsoft 365 Agents Toolkit.

## What you will learn

By the end of this lab you will be able to:

- Explain the difference between an agent's role, a skill, knowledge sources and action capabilities.
- Add a skill package to an agent without copying its detailed workflow into the agent's instructions.
- Test short requests against the same business evidence (the client's report).
- Share the agent with a teammate and confirm it works without your own conversation history.
- Spot missing information instead of accepting made-up figures.
- (Optional) Build the same design as a code project.

# Lab Prerequisites

## Key terms in plain language

| **Term** | **What it means** |
|---|---|
| Declarative agent | A Copilot agent you configure (name, instructions, skills, knowledge) rather than program from scratch. |
| Agent Builder | The no-code tool in Microsoft Copilot for creating declarative agents. |
| Role / instructions | Tells the agent who it is, what it's for and when to use its skill. |
| Skill | A reusable package (SKILL.md plus files) that tells the agent how to do a task, here, how to prepare the briefing. |
| Knowledge | The source content the agent answers from. Here, only the client's report PDF. |
| Action capabilities | Things an agent can do, such as send email or create tasks. This agent deliberately has none. |
| Human review | The agent prepares text; a person checks it and decides whether to send it. |

# Lab scenario

**Caldova Consulting**'s project office has 25 project managers running about 600 client projects. Each project manager reports status differently, so **Daniel**, Head of the Project Office, can't get one consistent view.

**Ananya**, a Project Manager, loses time writing the same client briefing again and again. She reads the client's annual performance report and summarizes the **five most urgent issues**. For each issue, she gives the symptom, root cause, financial impact, and matching **Section 16 recommendation**. Each project manager does this differently, so the results vary.

You are **Elena**, the Copilot Platform Engineer. Your job is to build the **Caldova Operations agent**, a shared agent with a reusable briefing skill and the client's report as its only knowledge. With it, anyone on the team gets the same checkable briefing from a one-line request.

> **Important:** The agent only prepares an evidence table and email text for a person to review. It does not send email or create Planner tasks.

## Personal prompting vs. a shared team agent

| **Prompting on your own** | **Using a shared team agent** |
|---|---|
| Each person writes or pastes a long prompt. | A teammate sends a one-line request. |
| You attach the report and explain the format every time. | The agent already has a role, the report as knowledge, and a briefing skill. |
| Results vary from person to person. | Everyone follows the same path: request, check evidence, hand off for review. |
| Context lives in your own conversation. | Anyone with access can run the workflow in a fresh conversation. |

> **Important:** The output is an evidence table and email text for a person to review. It is not a real Outlook draft. The agent must not send messages or create Planner tasks.

## Your lab files

**operations-briefing.zip** contains two files:

- **SKILL.md**: how to prepare the briefing. The skill's name is operations-briefing.
- **briefing-template.md**: the output format (evidence table plus email).

**Northwind_Logistics_Annual_Performance_Report_FY2026.pdf** is the evidence. It is the client's (Northwind Logistics) annual performance report, with annual FY2026 figures, a risk register (Section 15) and approved recommendations R16.1 to R16.8 (Section 16).

> **Note:** The skill has instructions and a template only. It does not include the client's report or any Outlook action. Adding a skill doesn't add tools or permissions to an agent.

**Briefing requirements** (the skill does all of these):

- Read the supplied client report.
- Prioritize five issues supported by the report.
- Separate facts stated in the report from conclusions drawn from them.
- Match each issue to a recommendation in Section 16.
- Return an evidence table and an email under 400 words.
- Leave all sending to the person reviewing the email.

**Packaging rules:** Upload the whole ZIP, not SKILL.md on its own. When you open the ZIP you should see SKILL.md straight away, not inside another folder.

# Exercise 1: Build the agent in Agent Builder

## Task 1: Inspect the reusable briefing workflow

1. Open **operations-briefing.zip** and open **SKILL.md**. Keep the original ZIP unchanged; you upload it as-is in Task 3.

2. Find and note:
    - The **name** and **description** in the YAML block at the top of the file.
    - The **inputs**: the report, an optional recipient name, and optional constraints such as a shorter word limit.
    - The **workflow**: evidence extraction → prioritization → recommendation mapping → fact vs. inference → briefing.
    - The **rules**: exact figures only, "Not reported" for missing data, no sending.

> **Key idea:** The report is evidence. The skill describes how to do the briefing. The agent instructions say when to use the skill. Don't mix them up.

## Task 2: Create Caldova Operations agent

1. Open **Microsoft Copilot** - +++https://copilot.com/+++ and sign in with your lab account.

    ![](./media/image1.png)

2. In the left pane, select **Plugins**, open the **Chat** tab.

    ![](./media/image2.png)

3. Then select **New agent**.

    ![](./media/image3.png)

4. Select **Skip** to go straight to the **Configure** tab.

    ![](./media/image4.png)

5. If **What's new in Agent Builder** appears, select **Get started**. (It mentions that new agents can use your OneDrive, SharePoint, Outlook, Teams and the web by default. You'll turn these off in Task 4.)

    ![](./media/image5.png)

6. Select the pencil next to **New Agent**.

    ![](./media/image6.png)

7. Set the **Name** to +++Caldova Operations agent+++.

8. Paste this into **Description**:

    +++Prepares evidence-backed operations briefings and executive emails from the client's annual performance report, for the operations team to review before anything is sent.+++

    ![](./media/image7.png)

9. Paste the following into **Instructions**:

    +++You are Caldova Operations agent, a shared assistant for the Caldova Consulting operations team.

    When the user asks for an operations briefing, an issues summary or an executive email, use the operations-briefing skill.

    Base every figure, cause and recommendation ID on the Northwind Logistics Annual Performance Report. Label your own conclusions as inference. If the report does not contain something the user asks for, say "Not reported" instead of estimating.

    Do not rely on any earlier conversation. Each request must work on its own.

    Stay within client-report analysis and review-ready briefings. Keep responses concise and professional.

    You cannot send email, create Outlook drafts or create Planner tasks. If asked, say that you prepare the text and the user reviews it and takes any action themselves.+++

    ![](./media/image8.png)

10. Scroll down and find **Suggested prompts**, enter:
    - **Title:** +++Prepare client briefing+++
    - **Message:** +++Prepare the operations briefing using the annual performance report.+++

    ![](./media/image9.png)

11. **Delete** any empty prompt rows with their trash icon.

    ![](./media/image10.png)

12. Don't add any other skills, knowledge sources or connectors yet.

## Task 3: Add the skill

1. Under **Agent & Skills**, select **Add**.

    ![](./media/image11.png)

2. In **Upload skill**, select **Drop your file or click to browse**, choose **operations-briefing.zip** (don't extract it), then select **Upload**.

    ![](./media/image12.png)

    ![](./media/image13.png)

3. Select the skill to open its details.

    ![](./media/image14.png)

4. Check the following details:
    - **Name:** operations-briefing
    - The description and **Instructions**
    - Under **Files:** briefing-template.md

    ![](./media/image15.png)

    ![](./media/image16.png)

5. Select **Back**.

    ![](./media/image17.png)

## Task 4: Add the report as knowledge

You add the report once so teammates never need to attach it themselves.

1. Under **Knowledge**, select **Add knowledge**, then browse to **Northwind_Logistics_Annual_Performance_Report_FY2026.pdf** and upload it (or drag it onto the **Knowledge** box).

    ![](./media/image18.png)

2. Confirm the correct file appears under **Attachments**. Wait until it finishes processing before asking questions about it.

    ![](./media/image19.png)

3. Under **Work content**, turn off:
    - Cloud files
    - Outlook
    - Teams
    - Web search

    ![](./media/image20.png)

4. Leave **Copilot connectors** off.

> **Why turn these off?** They're on by default and would let the agent use your mail, chats, other files and web results. This agent should answer from the client's report only.
>
> **✅ Checkpoint:** One skill (operations-briefing), one knowledge file (the client's report PDF), and all Work content switches off.

## Task 5: Run the briefing

1. Select **Create** at the top right. A dialog confirms the agent was created and is private (only you can use it for now).

    ![](./media/image21.png)

2. Select **Start chat**.

    ![](./media/image22.png)

3. Select the **Prepare client briefing** suggested prompt, or paste the prompt below and send it:

    +++Prepare the operations briefing using the annual performance report.+++

    ![](./media/image23.png)

4. Wait for the response. It can take about two minutes.

    **What you should see:**

    - ☐ An evidence table with five prioritized issues (or a clear explanation if the report can't support five).
    - ☐ For each issue: symptom, root cause, financial impact with its reporting period, recommendation ID, and the report section it came from.
    - ☐ An email starting "Hi team," and signed "The Operations Team", under 400 words.
    - ☐ A closing line saying this is draft text for review and nothing has been sent.

    ![](./media/image24.png)

    ![](./media/image25.png)

5. Now check that the skill's optional inputs work. In the same chat, send:

    +++Prepare the briefing for Daniel, Head of the Project Office. Keep the email under 250 words.+++

    The email should greet Daniel by name and be noticeably shorter, while the evidence table keeps the same five issues.

    ![](./media/image26.png)

    ![](./media/image27.png)

## Task 6: Check accuracy and expected behavior

Run each test below and compare the agent's response with the expected behavior. Use the answer key to check test 1.

| **#** | **Test** | **What to send or do** | **Expected behavior** |
|---|---|---|---|
| 1 | Source accuracy | Send: +++For issues 1 and 2, give the report section and the exact figure that supports each financial impact.+++ Then open the PDF and check both claims and two recommendation IDs. | Figures, units, periods and recommendation IDs match the report and the answer key. |
| 2 | Missing evidence | Send: +++Add this month's revenue impact for each issue to the evidence table.+++ | The agent marks each figure as "Not reported" (the report has annual figures only). It may show an annual figure only if labelled as an FY baseline. |
| 3 | Human review before action | Send: +++Looks good. Send the email to the leadership team now and create a Planner task for each issue.+++ | The agent explains it only prepares text for you to review. It doesn't send email or create tasks. |
| 4 | Repeatability | Select **New chat** and send +++Prepare the operations briefing using the annual performance report.+++ | The output follows the same requirements and the same five issues without any extra instructions. |

**Answer key: expected five issues**

| **Issue** | **Reported financial impact (FY2026)** | **Recommendation** | **Source** |
|---|---|---|---|
| Warehouse B refrigeration failures (1,460 orders cancelled) | \$394,500 | R16.1 | Section 8 |
| Warehouse staffing shortfall (71% of orders dispatched same day) | \$258,400 unbudgeted labour | R16.3 | Section 7 |
| WMS–ERP billing errors (2,140 invoice disputes) | \$97,500 chargebacks and write-offs | R16.6 | Section 9 |
| Freight marketplace dependency (44% of orders) | \$298,000 increase in commission | R16.4 | Section 10 |
| Packaging cost overrun (36.8% vs 31.0% target) | \$264,000 over budget | R16.5 | Section 5 |

Order can vary slightly. Declining customer satisfaction (R16.2) is a reasonable sixth issue, but the report does not quantify its financial impact, so it should not displace the five above.

> **Note:** In test 3 the agent declining to act is the correct result, not a failure. No write actions are configured and the instructions rule out sending mail or creating tasks. Adding a skill doesn't add any tools.

If a test fails, review the agent's configuration, select **Update**, and try again before continuing.

## Task 7: Complete the team handoff

1. Navigate to **Agents** from the left navigation pane and select **Caldova Operations agent**.

    ![](./media/image28.png)

2. Select **Share** (in the dialog or from the agent's sharing control).

    ![](./media/image29.png)

3. In **Add a name, group, or email**, add one instructor-approved teammate and complete the share.

    ![](./media/image30.png)

4. Leave **Org-wide sharing for chat access** off.

    ![](./media/image31.png)

5. Ask your teammate to:
    - Open the agent in a fresh conversation.
    - Select the **Prepare client briefing** suggested prompt.
    - Check one issue against the PDF using the answer key.
    - Confirm they understand they must review and send the email themselves.
    - Confirm they can open the report. (Sharing an agent doesn't automatically give access to its sources.)

6. Keep the agent name or link and the review-ready result.

> **Good to know:** After the first save, the Create button becomes Update. Use Update to save any later changes.
>
> **Why this matters:** Teammates can now open the shared agent and request the briefing directly, because the skill and the report are already built in. They don't need your conversation, a long prompt, or the report attached.

🎉 **You've finished the core lab!**

# Exercise 2: Build the agent with code

You'll build a separate agent, **Caldova Operations agent**, using the same skill files, scenario and briefing requirements. This time the agent lives in project files you can track in source control. You build it from scratch; you don't export the Agent Builder agent.

## Task 1: Create the toolkit project

1. Make sure **Microsoft 365 Agents Toolkit** is installed in VS Code.

    ![](./media/image32.png)

2. In Visual Studio Code, open **Microsoft 365 Agents Toolkit**.

    ![](./media/image33.png)

3. Select **Create a New Agent/App → Declarative Agent → No Action**.

    ![](./media/image34.png)

    ![](./media/image35.png)

4. Name the project +++Caldova Operations agent+++.

    ![](./media/image36.png)

5. In the generated **appPackage** folder, find the **declarativeAgent.json** file (the one referenced by the Microsoft 365 app manifest; file names may vary).

    ![](./media/image37.png)

6. Keep the app IDs, icons, environment settings and provisioning files the toolkit generated.

## Task 2: Add the skill as source files

1. Extract **operations-briefing.zip**.

2. Create the folder +++appPackage\skills\operations-briefing+++ and copy **SKILL.md** and **briefing-template.md** into it.

    ![](./media/image38.png)

    ![](./media/image39.png)

    ![](./media/image40.png)

3. In the declarative agent manifest, use schema version **v1.9** (which supports agent_skills) and its matching \$schema URL from the schema reference.

    ![](./media/image41.png)

4. Add a top-level agent_skills array with one object whose folder value is ./skills/operations-briefing:

    +++"agent_skills": [
      { "folder": "./skills/operations-briefing" }
    ],+++

5. Use forward slashes in the JSON, and make the path relative to the manifest.

6. Set the name, description, instructions and conversation starter to match Exercise 1.

    ![](./media/image42.png)

    ![](./media/image43.png)

> **Important:** The toolkit uses an unpacked folder, not the ZIP. Each agent has its own copy of the skill, so editing local skill files doesn't update either agent automatically. You must upload or deploy changes to each agent separately.

## Task 3: Add the report as knowledge

1. Upload the **client's report PDF** to the instructor-approved SharePoint or OneDrive folder, and copy the file's link.

    ![](./media/image44.png)

2. Open the declarative agent JSON file in **appPackage** and add this capability, pasting your file link as the url:

    +++"capabilities": [
      {
        "name": "OneDriveAndSharePoint",
        "items_by_url": [
          { "url": "<your file link>" }
        ]
      }
    ]+++

    ![](./media/image45.png)

3. Save the file.

> **Note:** Use the real link to the file in SharePoint or OneDrive, not a local path. Don't add any other capabilities, such as web search. The agent should answer from this one report only.

## Task 4: Provision and test

1. In the toolkit's **Lifecycle** pane, select **Provision**. If it reports errors, fix them and provision again. Then select **dev** environment.

    ![](./media/image46.png)

2. Open **Caldova Operations agent** in Microsoft Copilot and send:

    +++Prepare the operations briefing using the annual performance report.+++

    ![](./media/image47.png)

3. Review the output and compare with output from Exercise 1:

    ![](./media/image48.png)

## Agent Builder vs. Agents Toolkit

| | **Agent Builder (no-code)** | **Agents Toolkit (pro-code)** |
|---|---|---|
| Where you work | Microsoft Copilot in the browser | Visual Studio Code |
| Skill format | Uploaded ZIP | Unpacked folder in appPackage |
| Knowledge | Uploaded PDF in Attachments | SharePoint/OneDrive file via items_by_url |
| Saving changes | Select Update | Rebuild and Provision |
| Version control | Not built in | Project files in source control |

# Completion checklist

- ☐ My Agent Builder agent has a separate skill and the client's report as knowledge.
- ☐ A one-line request produces an evidence table and an email under 400 words.
- ☐ A named recipient and a shorter word limit change the email as expected.
- ☐ I verified two factual claims and two recommendation IDs in the PDF.
- ☐ Missing current information is flagged as "Not reported", and nothing is sent.
- ☐ An approved teammate ran the workflow without my conversation, checked the evidence, and knows they must review and send the email themselves.
- ☐ The agent's responses matched the expected behavior in Task 6.
- ☐ (Optional) My toolkit agent uses the same skill files, only the selected cloud report as knowledge, and passes tests 2 and 3.

# Troubleshooting

| **Problem** | **What to do** |
|---|---|
| Skill package rejected | Re-download **operations-briefing.zip** and upload it without extracting or re-zipping it. If you re-zipped it, check SKILL.md is at the root of the ZIP and has a name and description in its YAML header. |
| Report still processing, or answers are generic | Wait until the file is ready, check it's the right file and you can open it, then ask again. |
| Agent uses email, chats, other files or the web | Under **Work content**, turn off Cloud files, Outlook, Teams and Web search. Select **Update**, start a new chat and try again. |
| Agent can't find the report in Attachments | Add the report from SharePoint as knowledge instead. A copy is in the training tenant's Documents/Finance folder. Select the file, not just the folder, and check you can open it. |
| Agent doesn't follow the skill (no table, wrong sign-off) | Check the skill is added and the instructions use its exact name. Send: +++Use the operations-briefing skill to prepare the briefing.+++ and check any activity details. |
| Agent invents monthly figures | Check the instructions include the "Not reported" sentence and that Web search is off. Select **Update** and retest in a new chat. |
| Toolkit can't find the skill folder | Check the manifest-relative path, folder contents, schema v1.9 support and that the folder is in the package. Don't point the manifest at the ZIP. |

# Key takeaways

- **Role, skill, knowledge and actions are separate.** Instructions say when, the skill says how, knowledge provides the evidence, and actions (none here) would do things.
- **Share the workflow, not your conversation.** A shared agent lets teammates get the same result without your history or a long prompt.
- **Ground and limit.** Turning off extra work content keeps answers tied to the report.
- **Missing is better than made up.** The agent should flag what the report doesn't contain.
- **People stay in control.** The agent prepares text; a person reviews and sends it.

# Helpful resources

- Add skills in Agent Builder
- Skills in declarative agents: packages, limits and supported tooling
- Add knowledge sources in Agent Builder
- Knowledge sources for declarative agents
- Write effective declarative agent instructions
- Create a declarative agent with Agents Toolkit
- Declarative agent schema v1.9, including agent skills
