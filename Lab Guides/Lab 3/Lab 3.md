# Lab 3 - Author instructions and skills for Caldova's Project Status agent

## Scenario: Caldova Consulting

Caldova Consulting's project office has 25 project managers running about 600 client projects. Project lists sit in SharePoint and Excel, milestones in a delivery tracker, budgets in Dynamics 365 Project Operations, and status in emails and meeting notes. Ananya, a project manager, tracks 40 projects and loses a day every week to status reports. Daniel, Head of the Project Office, wants every PM to report status the same way.

Elena, Caldova's Copilot Platform Engineer, builds a **Project Status Agent**. She keeps its instructions to a **short role** and puts the detailed procedure into a **reusable Skill**: Daniel's status standard, the RAG rules, the report template and a checker script. She tests it on one of Ananya's projects, the Harbor City Resident Services Portal. Daniel's rule: no report goes to a client until it is checked against the source.

**You are Elena.** By the end you will have:

- A Project Status Agent with reviewed Work IQ access and concise base instructions
- The project-status Skill attached and inspected
- A status report in Markdown and PDF, plus a CSV checklist of gaps
- A real, code-generated PNG chart of the project's budget allocation (five workstreams, total 100%), verified against the source

## Lab files and prerequisites

### Access you need

- **Proctor-led event:** sign in with the provided, pre-provisioned lab account.
- **Your own tenant:** an admin must first complete the prerequisites at https://microsoft.github.io/mcs-labs/labs/mcs-skills-authoring/#prerequisites (Microsoft Copilot harness access, permission to create agents and use Skills, Copilot Studio credits, a Work IQ connection, and sandbox code execution with a charting library available).
- No prior Skill-authoring experience is needed.

## Exercise 1 – Configure: Give the agent its role

**Goal:** Start with a short role and check the identity behind the agent's work tools.  
**Finish line:** A Project Status Agent with reviewed Work IQ access and concise base instructions.

### Task 1.1 – Create and name the agent

1. Go to +++https://copilotstudio.microsoft.com+++ and **sign in with the provided lab account**.

2. Confirm you land on the Copilot Studio **Home** page.

3. Select **Agent** (the option that creates an agent on the **Microsoft Copilot harness**).
    - If you don't see it on Home: open the **Agents** menu and select **More create options** (beside **New agent**), then choose **Agent**.
    - **Do not** use the plain **New agent** button and **do not** pick the **Standard** harness.

    ![A screenshot of a computer Description automatically generated](./media/image1.png)

4. The agent opens on the **Build** tab. Select the name **Untitled Agent** and replace it with:

    +++Project Status Agent+++

    ![A screenshot of a computer Description automatically generated](./media/image2.png)

5. **(Check the harness)** In the left navigation pane, select **Agents**.
    - If a **Leave without saving?** dialog appears, select **Save and continue**.
    - On the **Agents** page, find the **Project Status Agent** row. The **Agent harness** column must show **Microsoft Copilot**. (The **Status** column shows **Draft**, which is expected.)
    - Select **Project Status Agent** to reopen it, and continue on the **Build** tab.

    ![A screenshot of a computer Description automatically generated](./media/image3.png)

    ![A screenshot of a computer Description automatically generated](./media/image4.png)

### Task 1.2 – Review the components and Work IQ connection

1. On the **Build** tab, look at the **right-hand panel**. Find the sections **Skills**, **Tools** and **Knowledge**. **Work IQ** is already added under **Tools**, and **Search all websites** under **Knowledge**.

    ![](./media/image5.png)

2. Under **Tools**, select the **Work IQ** chip itself. The **Edit tool** window opens.

    ![A screenshot of a computer Description automatically generated](./media/image6.png)

3. Review **Sources**, the Microsoft 365 services the agent can use: **SharePoint**, **OneDrive**, **Outlook mail**, **Teams**, **Calendar** and **People** are ticked (Read-write). **Business Apps** is not ticked. Leave them as they are.

    ![A screenshot of a computer Description automatically generated](./media/image7.png)

4. Check **Connection** (top right of the window):
    - **Provided by end user** (the lab default): nothing to connect now. Each person signs in with their own account the first time the agent uses Work IQ. If a connection prompt appears later in **Preview**, select it and sign in with your **lab account**.
    - **A sign-in prompt or no connection**: open the **Connection** drop-down, sign in with your **lab account**, then select **Done**.

    ![A screenshot of a computer Description automatically generated](./media/image8.png)

5. Select **Cancel** to close the window. **Done** stays greyed out because nothing changed.

    ![A screenshot of a computer Description automatically generated](./media/image9.png)

6. If **Work IQ is missing** from Tools: select **+** beside **Tools** → search +++Work IQ+++ → open the **MCP** tab → select **Work IQ**.

7. Leave the existing **Search all websites** source in place. **Do not add extra connectors.**

> **Notice this:** Work IQ operates on the signed-in user's Microsoft 365 data. It can only see what that user can already access. In production, Ananya's agent would read her own mail and meetings this way. In the lab you attach an update pack instead, so everyone works from the same data.

### Task 1.3 – Set the always-on instructions

1. Still on **Build**, find the **Instructions** box (**Build → Instructions**). Do **not** paste this into the Preview chat.

2. Paste the **entire** block below:

    +++You are the Project Status Agent for Caldova Consulting's project office. You help project managers write clear, accurate weekly status reports for client projects.

    When you are given project updates (emails, meeting notes, a delivery tracker or budget extract, or an update pack):
    - Use only the material provided or found in our Microsoft 365 data: project lists, delivery tracker, budgets, emails and meeting notes.
    - Write in our voice - direct, factual, and free of marketing filler.
    - Keep the report self-contained so the PM can review it and send it to the client.
    - Never invent dates, figures, owners or decisions. If you cannot find a source, say so.

    Ask a clarifying question when the request is ambiguous. Keep answers concise unless asked for detail.+++

    ![A screenshot of a computer Description automatically generated](./media/image10.png)

3. Keep the detailed status procedure out of here; it goes in the Skill in Exercise 2.

4. Select **Save** shown as a **disk icon** (top right) if it is enabled and wait for the save to finish.

    ![A screenshot of a computer Description automatically generated](./media/image11.png)

    ![A screenshot of a computer Description automatically generated](./media/image12.png)

> **Why not paste the whole procedure here?** Base instructions are always on and define the agent's role, so they should stay short. A detailed, reusable procedure belongs in a Skill, which loads only when it is relevant.

**Quick check:** Where should the detailed status-report procedure live?

- ✅ In a Skill, separate from the short base instructions.
- ❌ Only in a long greeting pasted into every conversation.

> **Something not matching?** If your agent or Work IQ options look different, confirm you are on the Microsoft Copilot harness and using the provided lab account. Ask the facilitator about missing rollout or connection access. Don't create the agent on a different harness.

## Exercise 2 – Inspect: Read the playbook before trusting it

**Goal:** Attach a real Skill package and discover what makes it more than a long prompt.  
**Finish line:** The project-status Skill attached, with its description and status standard inspected.

### Task 2.1 – Upload and save the Skill

1. Have **project-status.zip** (File 1) ready. Keep it zipped.

2. In your agent, go to **Build → Skills** (right-hand panel) → select **+** → select **Upload a skill**.

    ![A screenshot of a computer Description automatically generated](./media/image13.png)

3. Choose **project-status.zip** and wait for **Saving skill…** to finish.

4. Confirm **project-status** now appears **above Work IQ** in the panel.

    ![](./media/image14.png)

5. Select **Save** if it is enabled and wait for the message **Your agent has been saved**.

> **Notice this:** The **Draft** badge can remain on a saved, unpublished agent. That is normal.

> **Note:** Upload accepts a bare SKILL.md or a ZIP that contains one, and the file must have YAML **name** and **description** fields. **Create from blank** is a separate option for building a Skill in place.

### Task 2.2 – Read the Skill and its reference files

1. In the **Skills** section, select **project-status** to open its files (the Skill viewer).

    ![A screenshot of a computer Description automatically generated](./media/image14.png)

2. Open **SKILL.md** and read the **Name**, **Description** and **Instructions**. Notice how phrases such as *"status report"*, *"weekly update"* and *"where does this project stand"* match the way PMs will ask.

    ![A screenshot of a project report Description automatically generated](./media/image15.png)

3. In the **file tree**, open **references/status-standard.md**. Review the required sections and the **RAG rules** table (for example, Budget is Amber when forecast at completion is more than 5% and up to 10% over the approved budget).

    ![A screenshot of a computer Description automatically generated](./media/image16.png)

4. Open **assets/status-template.md** and **scripts/check_status.py** to see the report layout and the checker.

    ![A screenshot of a computer Description automatically generated](./media/image17.png)

    ![A screenshot of a computer Description automatically generated](./media/image18.png)

5. Select the **…** button beside **X** (top right of the viewer) to see the **Download** and **Replace** options. (You don't need to use them.)

    ![A screenshot of a computer Description automatically generated](./media/image19.png)

6. Close the viewer with **X**.

    ![A screenshot of a computer Description automatically generated](./media/image20.png)

> **Notice this:** The status standard is a fictional sample of Daniel's rules. In a real deployment, Caldova would replace it with the project office's approved standard.
>
> Uploaded Skills are **read-only**: edit the downloaded package and use **Replace** to upload changes. A Skill made with **Create from blank** can be edited in place.

**What is included in the Skill package?** More than a prompt: SKILL.md (name, description and instructions), **reference files** that supply approved rules (the status standard), an **asset** (the report template) and **scripts** (the PDF builder and the checker that produces status-checks.csv). The description is what the agent uses to decide when to load the Skill, so a vague description can stop it from loading.

**Quick check:** The uploaded Skill needs a correction. What is the right path?

- ❌ Edit its read-only Name and Instructions fields directly.
- ✅ Download, edit the package, then use Replace.

> **Something not matching?** If the package won't upload, read the exact validation error. Check that the package contains SKILL.md with YAML name and description fields. If you still can't fix it, show the error to the facilitator.

## Exercise 3 – Test: Test the Skill with a project update

**Goal:** Ask for a status report without naming the Skill, then inspect activation and the actual files.  
**Finish line:** A status report in Markdown and PDF, plus a CSV checklist from the bundled script.

### Task 3.1 – Attach the update pack and request a report

1. Have **caldova-harbor-portal-update-pack.md** (File 2) ready.

2. Open the **Preview** (test) pane.

    ![](./media/image21.png)

3. Make sure **Debug mode** is **on** (leave it on).

    ![A screenshot of a computer Description automatically generated](./media/image22.png)

4. Select the **+** button beside the message box → attach **caldova-harbor-portal-update-pack.md**.

    ![](./media/image23.png)

5. Send this prompt (do **not** name the Skill):

    +++Here is this week's update pack for my Harbor City portal project. Prepare my status report.+++

    ![](./media/image24.png)

6. Wait for the run to finish.

    ![A screenshot of a computer Description automatically generated](./media/image25.png)

> **Notice this:** The go-live date is still held, but the agent should still rate the project **Amber**, not Green. Following the thresholds instead of the optimistic headline is the behavior you want.

### Task 3.2 – Inspect the Skill-load trace

1. In the **activity trace** (shown because Debug mode is on), find the **project-status** card and **expand** it.

2. Under **Input**, look for **Used skill: project-status**. This shows which Skill the agent selected.

    ![A screenshot of a computer Description automatically generated](./media/image26.png)

3. You don't need to read the rest of the trace; it can mention an incomplete step even when the run worked.

### Task 3.3 – Download and check the report files

1. Read the agent's **summary** for the overall status and for anything it needs from you.

2. The reply contains **file cards**. Download and open all three:
    - **status-report.md**
    - **status-report.pdf**
    - **status-checks.csv**

    ![A screenshot of a computer Description automatically generated](./media/image27.png)

3. Check that the **forecast at completion ($516,000)** is the same in the PDF and the Markdown.

    ![A screenshot of a computer Description automatically generated](./media/image28.png)

    ![A screenshot of a computer Description automatically generated](./media/image29.png)

4. Compare the report's RAG ratings with the expected results:

    | **Dimension** | **Expected** | **Why (from the update pack and the standard)** |
    |---|---|---|
    | Schedule | Amber | M3 Build complete forecast 14 days late (15 Jan → 29 Jan 2027) |
    | Budget | Amber | \$516,000 vs \$480,000 = 7.5% over (more than 5%, up to 10%) |
    | Scope | Amber | SMS notifications moved to phase 2; change request not yet raised |
    | Risk | Amber | One High risk (payment gateway) with an owner and mitigation |
    | Overall | Amber | Worst of the four |

    ![A screenshot of a computer Description automatically generated](./media/image30.png)

5. Open **status-checks.csv**. Each row is a gap the agent left for you, such as *\[NEEDS PM INPUT: next steering committee date\]*, with its **line number** in the Markdown. Find one of those markers in the Markdown or PDF.

    ![A screenshot of a computer Description automatically generated](./media/image31.png)

6. Pick **one item** in the report and trace it to its source: a figure to the update pack, or a rating to its rule in **references/status-standard.md** (reopen it from **Build → Skills → project-status**). Also check the **Decision log** records the SMS decision with date (10 December 2026) and decision-maker (Maria Lopez).

    ![A screenshot of a computer Description automatically generated](./media/image32.png)

> **Notice this:** status-checks.csv comes from the Skill's bundled script. It lists unfilled markers such as \[NEEDS PM INPUT\], TBD or leftover template placeholders, plus any missing required headings. **It doesn't check whether figures or ratings are correct.** That's your job.

**Why did the agent select the Skill without being told to?** The orchestrator matched your request ("prepare my status report") to the Skill's **description**. The playbook steers the agent toward the approved standard, but it doesn't guarantee correct ratings.

## Exercise 4 – Verify: Turn source figures into evidence (8 min)

**Goal:** Require a real code-generated chart and verify it against the update pack, not the report.  
**Finish line:** An actual downloadable PNG plus five budget allocations totaling 100%.

### Task 4.1 – Ask the sandbox to read the source

1. Stay in the **same Preview conversation**.

2. Select **+** beside the message box and attach **caldova-harbor-portal-update-pack.md** again.

    ![A screenshot of a computer Description automatically generated](./media/image33.png)

3. Send the prompt below and wait for the result. If the agent says it can't find the update pack, attach **caldova-harbor-portal-update-pack.md** again with **+** and resend.

    +++Use your sandbox to analyze section 4, Budget allocation by workstream, of the attached Harbor City project update pack. Read the source file with code and extract the workstream names and allocation percentages; do not use figures from the status report.

    Execute code to create a horizontal bar chart using matplotlib if it is installed, or another charting library already available in your sandbox. Keep the workstreams in source order, label every bar with its percentage, and label the axis "Allocation (% of approved budget)". Title the chart "CAL-2041 Harbor City portal - Budget allocation by workstream".

    Check that there are five workstreams and that their allocations sum to 100. If the source differs, report the discrepancy rather than changing its values. Save the chart as cal-2041-budget-allocation.png, verify the image opens, and attach the actual PNG. Also show the extracted data table and name the charting library you used.

    Do not regenerate the status report, install packages, call external services, or invent data. If sandbox execution, the source file, or a usable charting library is unavailable, report that explicitly instead of claiming to have created a chart.+++

    ![A screenshot of a computer Description automatically generated](./media/image34.png)

4. Confirm the reply includes the **extracted data table**, the **charting library used**, and the **attached PNG**.

    ![](./media/image35.png)

### Task 4.2 – Download the chart and compare with the source

1. Open the attached chart and select **Download** to save **cal-2041-budget-allocation.png**.

    ![A screenshot of a computer Description automatically generated](./media/image36.png)

    ![A graph with blue bars Description automatically generated](./media/image37.png)

    ![A screenshot of a graph Description automatically generated](./media/image38.png)

2. Open **caldova-harbor-portal-update-pack.md** in Notepad (the same way you opened status-report.md) and go to **4. Budget allocation by workstream**.

    ![A screenshot of a computer Description automatically generated](./media/image39.png)

3. Compare: the chart must show the same five workstreams **in the same order** with these values:

    | **Order** | **Workstream** | **Allocation (% of approved budget)** |
    |---|---|---|
    | 1 | Discovery | 10 |
    | 2 | Design | 15 |
    | 3 | Build | 40 |
    | 4 | Testing | 20 |
    | 5 | Deployment and training | 15 |
    | | **Total** | **100** |

    ![A screenshot of a graph Description automatically generated](./media/image40.png)

4. Remember: these are **approved budget allocations**, not money spent to date.

> **Pause and reveal:** Verify the actual file against the source, not the agent's description of the file.

**Quick check:** What does 40 for Build mean? Build was allocated 40% of the $480,000 approved budget. It does **not** mean 40% has been spent.

## Wrap-up

- **Don't publish** the agent or send reports to clients. Keep reports as reviewed drafts.
- **Stop test runs** when finished to avoid unnecessary credit use.
- Follow your facilitator's guidance on keeping or deleting your agent and downloaded files.

**Reflection for Caldova:** What else in the project office's week (risk calls, decision logging, the 7 am daily status roll-up) should be a short instruction, and what should be a Skill with its own reference files and scripts?

## Conclusion

You built a Project Status Agent that turns one week of scattered updates into a standard status report, and you checked it against the source before trusting it.

**What you built**

- A **Project Status Agent** on the Microsoft Copilot harness, with Work IQ reviewed and a short role in its instructions
- The **project-status Skill**, carrying Daniel’s status standard, RAG rules, report template and checker script
- A **status report** for the Harbor City portal (CAL-2041) in Markdown and PDF, with a gaps checklist (status-checks.csv)
- A **code-generated chart** of the budget allocation, verified against the update pack

**What this means for Caldova:**

- **Ananya** gets a first draft of her weekly report in minutes, with the gaps she must fill clearly marked.
- **Daniel** gets every PM reporting in one format with the same RAG rules, because the standard lives in one Skill that every agent shares.
- **Elena** can update the standard once (download, edit, **Replace**) and every agent using the Skill follows the new rules.
