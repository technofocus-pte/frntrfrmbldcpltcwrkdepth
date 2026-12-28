# Lab 7 - Build a multi-agent project intake agent for Caldova with Copilot Studio

## Lab overview

### Scenario

New client projects reach Caldova’s project office through emails and calls. Project managers forget details, nobody checks the risk consistently, and Daniel finds out about large, risky projects too late.

Elena’s team builds a multi-agent solution in Copilot Studio:

| **Component** | **What it does** |
|---|---|
| Risk Check agent | A specialist agent that rates a project request Low, Medium or High risk using Caldova’s delivery intake policy |
| Project Intake agent | The primary agent that project managers talk to. It collects the request details, asks the Risk Check agent for a rating and submits the request. |
| Submit project request workflow | A deterministic workflow that emails the request and risk rating to the approver and confirms submission to the agent |

### Learning objectives

- Create agents on the Microsoft Copilot harness with instructions and knowledge
- Connect a published agent to a primary agent and write a clear routing description
- Build a workflow that an agent calls as a tool
- Test delegation and tool calls in Preview and the activity trace

> **Important:** Building, previewing, testing and evaluating agents on the Microsoft Copilot harness can consume Copilot Credits.

## Exercise 1: Build the Risk Check agent

### Task 1: Create the agent

1. Sign in to Copilot Studio at +++https://copilotstudio.microsoft.com+++ and select the lab environment.

    ![A screenshot of a computer Description automatically generated](./media/image1.png)

2. On the **Home** page, select the **Agent** tile. Alternatively, select **Agents** in the side pane, then **New agent**.

    ![A screenshot of a computer Description automatically generated](./media/image2.png)

3. In the name field, enter +++Caldova Risk Check+++.

4. In the **Instructions** section, paste:

    +++You are Caldova Consulting's delivery risk checker.

    You receive a new project request with: client, project name, budget in USD, planned start date, contract type and any new technology involved.

    Rate the request Low, Medium or High risk using only the Caldova delivery intake policy in your knowledge. Reply in this format:

    Risk rating: \<Low|Medium|High\>

    Reasons: \<one bullet per policy rule that applies\>

    Mitigations: \<up to three practical actions\>

    Approval needed from: \<role named in the policy\>

    If information is missing, say what is missing instead of guessing.+++

    ![A screenshot of a computer Description automatically generated](./media/image3.png)

5. Select the **Save** icon.

    ![A screenshot of a computer Description automatically generated](./media/image4.png)

    ![A screenshot of a computer Description automatically generated](./media/image5.png)

### Task 2: Add the policy as knowledge

1. In the **Knowledge** section of the **Build** tab, **add** knowledge.

    ![A screenshot of a computer Description automatically generated](./media/image6.png)

2. Upload the **Caldova delivery intake policy** document from **C:/Lab Files** and click **Add to agent**.

    ![A screenshot of a computer Description automatically generated](./media/image7.png)

3. Wait until the document finishes processing.

    ![A screenshot of a computer Description automatically generated](./media/image8.png)

### Task 3: Test and publish

1. Select the **Preview** tab and send:

    +++New request: Northwind Traders, Inventory optimization, budget 600000 USD, start in 10 days, fixed price, uses a new AI forecasting service.+++

    ![A screenshot of a computer Description automatically generated](./media/image9.png)

2. Review the agent's response. It checked the request against each rule in the policy you uploaded:
    - **High:** the budget is over USD 500,000, the start is within 14 days, and the client has an existing Red project.
    - **Medium:** the project uses new technology and has a fixed price contract.

    The overall rating is High because the highest level that applies decides the result.

    > **Purpose:** The agent rates every request using the same company policy, not guesswork, so risky projects are identified before approval.

    ![A screenshot of a computer Description automatically generated](./media/image10.png)

    ![A screenshot of a computer Description automatically generated](./media/image11.png)

3. Select **Publish** and wait for publishing to finish.

    ![A screenshot of a computer Description automatically generated](./media/image12.png)

    ![](./media/image13.png)

    ![](./media/image14.png)

4. Check the agent’s settings and make sure other agents are allowed to connect to it. In the top bar, select the **three dots (…)** right of the **Monitor** tab.

    ![A screenshot of a computer Description automatically generated](./media/image15.png)

5. Select **Settings**.

    ![A screenshot of a computer Description automatically generated](./media/image16.png)

6. A dialog called **Agent settings** appears. Find **Allow other agents to connect** under the **AI+behavior** tab. Make sure the toggle is **On**.

    ![A screenshot of a computer Description automatically generated](./media/image17.png)

7. If you had to turn it on, save the change if there's a **Save** button, then **Publish** the agent again to be safe.

> **Note:** A connected agent must be published, available to connect and in the same environment as the primary agent.

## Exercise 2: Build the Project Intake agent

1. Go to **Agents** > **New agent**.

    ![A screenshot of a computer Description automatically generated](./media/image18.png)

2. Create another agent named +++Caldova Project Intake+++.

3. Paste these instructions:

    +++You help Caldova Consulting project managers submit new client project requests to the project office.

    1. Collect: client, project name, short scope, budget in USD, planned start date, contract type (fixed price or time and materials), any new technology, and the requesting project manager. Ask only for what's missing.
    2. Ask the Caldova Risk Check agent to rate the request.
    3. Show the user a summary with the risk rating, reasons and mitigations.
    4. Ask the user to confirm. Only after they confirm, submit the request with the Submit project request tool and tell them it was sent.

    Never promise the client a start date. The project office approves it.+++

    ![A screenshot of a computer Description automatically generated](./media/image19.png)

4. Save the agent.

    ![A screenshot of a computer Description automatically generated](./media/image20.png)

    ![](./media/image21.png)

### Task 1: Connect the Risk Check agent

1. On the **Build** tab, in the components panel, select **Connected agents**.

    ![A screenshot of a computer Description automatically generated](./media/image22.png)

2. In the **Add a connected agent** dialog, find and select **Caldova Risk Check**.

    ![A screenshot of a computer Description automatically generated](./media/image23.png)

3. Review its capabilities, then enter this description of when to use it:

    +++Use to rate a new client project request Low, Medium or High risk against Caldova's delivery intake policy. Send all the request details you have.+++

    ![A screenshot of a computer screen Description automatically generated](./media/image24.png)

4. Select **Connect** and confirm that the agent appears in the components panel.

    ![A screenshot of a computer screen Description automatically generated](./media/image25.png)

    ![A screenshot of a computer Description automatically generated](./media/image26.png)

> **Note:** The orchestrator decides when to delegate from the connected agent’s name and description, the user’s message and your instructions. Keep descriptions specific and don’t let them overlap.

## Exercise 3: Build the Submit project request workflow

1. On the Project Intake agent’s **Build** tab, select **Tools** (Add tool).

    ![A screenshot of a computer Description automatically generated](./media/image27.png)

2. In the **Add a tool** dialog, select **Add** next to the search bar, then **Workflow**. The workflow designer opens.

    ![A screenshot of a computer Description automatically generated](./media/image28.png)

3. Select the **When an agent calls the flow** trigger and click **+ Add an input**.

    ![A screenshot of a computer Description automatically generated](./media/image29.png)

4. Choose **Text** as the type.

    ![](./media/image30.png)

5. Enter the name +++ClientName+++.

    ![A screenshot of a computer Description automatically generated](./media/image31.png)

6. Repeat for the other six, all as **Text**:
    - +++ProjectName+++
    - +++BudgetUSD+++
    - +++StartDate+++
    - +++RequestedBy+++
    - +++RiskRating+++
    - +++RiskSummary+++

    ![A screenshot of a computer Description automatically generated](./media/image32.png)

7. Select the **+** on the line between **When an agent calls the flow** and **Respond to the agent**. The email must go between these two.

    ![A screenshot of a computer Description automatically generated](./media/image33.png)

8. Choose **Connector**, then search for +++Office 365 Outlook+++.

    ![A screenshot of a computer Description automatically generated](./media/image34.png)

9. Select **Send an email**.

    ![](./media/image35.png)

10. Set:
    1. **To**: your own email address (you act as Daniel)
    2. **Subject**: New project request: **ProjectName** for **ClientName** (**RiskRating** risk), using the trigger inputs as dynamic content
    3. **Body**: every trigger input on its own line, followed by +++Please approve or reject this request.+++

    ![A screenshot of a computer Description automatically generated](./media/image36.png)

    ![A screenshot of a computer Description automatically generated](./media/image37.png)

    > **Important:** Don't type the names shown in bold. For each one, place the cursor where the value should go, type **/** or select the **dynamic content** icon, and choose the input from the trigger. Each one should appear as a tag, not plain text.

11. If you’re asked to create or choose a connection for Outlook, sign in with your lab account.

12. After the email, add **Respond to the agent** (it may already be there).

    ![A screenshot of a chat Description automatically generated](./media/image38.png)

13. Add a **text output** named +++Result+++ and the value:

    +++Request sent to the project office for approval.+++

    ![A screenshot of a computer Description automatically generated](./media/image39.png)

    ![A screenshot of a computer Description automatically generated](./media/image40.png)

    ![](./media/image41.png)

14. In the **Respond to the agent** settings, check that **Asynchronous response** under **Networking** is **Off**.

    ![A screenshot of a computer Description automatically generated](./media/image42.png)

    ![A screenshot of a computer Description automatically generated](./media/image43.png)

15. Name the workflow +++Submit project request+++, select **Save**, then **Publish**.

    ![A screenshot of a computer Description automatically generated](./media/image44.png)

    ![A screenshot of a computer Description automatically generated](./media/image45.png)

    ![A screenshot of a computer Description automatically generated](./media/image46.png)

16. Go back to the agent’s **Build** tab.

    ![A screenshot of a chat Description automatically generated](./media/image47.png)

17. Confirm **Submit project request** is in the Tools list (the workflow details pane might open automatically). Open it and enter this description:

    +++Submits a confirmed project request and its risk rating to the project office for approval. Use only after the user confirms the summary.+++

18. **Save** the agent.

    ![A screenshot of a computer Description automatically generated](./media/image48.png)

    ![A screenshot of a computer Description automatically generated](./media/image49.png)

> **Important:** A workflow that an agent calls must respond within 100 seconds, so it can’t wait for Daniel’s decision. In production, a separate workflow would collect the approval. This lab sends the request and returns right away.

> **Note:** When an agent calls a workflow, each connector action uses the calling user’s own connections and permissions. If a connection is missing, the agent asks the user to connect their account.

## Exercise 4: Test the multi-agent solution

### Task 1: A high-risk request

1. On the **Project Intake** agent, select the **Preview** tab and send:

    +++I need to submit a new project for Northwind Traders: Inventory optimization, budget 600000 USD, starting in 10 days.+++

    ![A screenshot of a computer Description automatically generated](./media/image50.png)

    ![](./media/image51.png)

2. When it asks for the missing details, reply:

    +++Scope: optimize inventory levels using demand forecasting. Contract type: fixed price. New technology: a new AI forecasting service. Requesting project manager: Ananya.+++

    ![A screenshot of a computer Description automatically generated](./media/image52.png)

3. The agent calls **Caldova Risk Check** and shows a summary with a **High** rating, reasons and mitigations.

    ![A screenshot of a computer Description automatically generated](./media/image53.png)

4. Before you confirm, open the **activity trace** and check that **Caldova Risk Check** was called.

    ![A screenshot of a computer Description automatically generated](./media/image54.png)

5. Reply +++Yes, I confirm+++. If it asks you to connect **Outlook**, allow it.

    ![A screenshot of a computer Description automatically generated](./media/image55.png)

    ![](./media/image56.png)

6. Check the trace again for **Submit project request**, then check your mailbox for the email.

    ![A screenshot of a computer Description automatically generated](./media/image57.png)

    ![A screenshot of a computer Description automatically generated](./media/image58.png)

> **Expected result:** The summary shows High risk with policy-based reasons. After you confirm, the agent says the request was sent, and an email titled “New project request: Inventory optimization for Northwind Traders (High risk)” arrives.

### Task 2: A low-risk request

1. Start a new conversation in **Preview** and send:

    +++New request for Litware: Field service analytics, 120000 USD, time and materials, starting in six weeks, no new technology, requested by Ananya. Scope: build dashboards that show field service performance, such as response times and technician workload.+++

    ![A screenshot of a computer Description automatically generated](./media/image59.png)

    ![A screenshot of a computer Description automatically generated](./media/image60.png)

2. **Check the summary.** The rating should be Low: the budget is under USD 250,000, the start is more than 30 days away, there's no new technology, it's time and materials, and Litware has no Red project.

    ![](./media/image61.png)

    ![A screenshot of a computer Description automatically generated](./media/image62.png)

3. When it asks whether to submit, send:

    +++Yes, I confirm+++

    ![A screenshot of a computer Description automatically generated](./media/image63.png)

    ![A screenshot of a computer Description automatically generated](./media/image64.png)

4. Check your mailbox for the second email: **New project request: Field service analytics for Litware (Low risk)**

    ![A screenshot of a computer Description automatically generated](./media/image65.png)

### Task 3: Out of scope

1. Send a message unrelated to new projects, for example:

    +++What is the status of PRJ-2041?+++

    ![](./media/image66.png)

> **Expected result:** The Project Intake agent handles it itself and doesn’t call the Risk Check agent. It explains that it only handles new project requests.

![A screenshot of a computer Description automatically generated](./media/image67.png)

![A screenshot of a computer Description automatically generated](./media/image68.png)

> **Note:** If the agent misroutes requests, refine the connected agent’s description or the primary agent’s instructions, then test again.

### Task 4: Publish

1. Select **Publish** on the **Caldova Project Intake** agent.

    ![A screenshot of a computer Description automatically generated](./media/image69.png)

    ![A screenshot of a computer Description automatically generated](./media/image70.png)

> **Note:** When you share the published Caldova Project Intake agent, users don’t need the Risk Check agent shared with them separately for delegation to work. The Outlook action still uses each user’s own connection.

## Conclusion

In this lab, you built a multi-agent project intake solution for Caldova in Copilot Studio. The Project Intake agent collects the request details, the Risk Check agent rates the risk against the delivery intake policy, and the Submit project request workflow emails the confirmed request to the project office for approval.

**How this benefits Caldova**

- **Complete requests:** The agent asks for missing details, so project managers don't forget key information.
- **Consistent risk checks:** Every request is rated against the same policy, with clear reasons.
- **Earlier visibility:** Daniel sees large, risky projects before work starts, not after.
- **People stay in control:** Nothing is submitted until the project manager confirms, and the project office makes the final decision.
- **Easy to extend:** Each agent has one job, so Caldova can update the policy or add new agents without rebuilding the whole solution.
