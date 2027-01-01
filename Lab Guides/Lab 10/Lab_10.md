# Lab 10 — Discover and Govern Caldova’s Project Office Agents in the Agent 365 Registry

**Objective.** In this lab you will create an agent for Caldova Consulting’s project office, find it in the registry, review its details, assign and add owners, control who can use it, block and unblock it, and delete and restore it.

- Create a project office agent with Agent Builder
- Discover agents in the registry and review their details
- Assign and manage agent owners
- Control access to an agent and block or unblock it
- Delete, restore and export agents

**Why it matters.** The Agent Registry in the Microsoft 365 admin center is the inventory of every agent in your organization: Microsoft agents, agents built with Agent Builder and Copilot Studio, and third-party agents.

**Lab scenario.** Caldova Consulting’s project office has 25 project managers who run about 600 client projects. Each project manager reports status differently, so Daniel, Head of the Project Office, can’t compare projects.

Elena, the Copilot Platform Engineer, builds an agent that answers project managers’ questions about one shared set of status reporting rules. Ananya and the other project managers will rely on it, so Caldova needs to know that the agent exists, who owns it, who can use it, and how to stop or restore it.

You are Elena. Use your lab administrator account for Elena throughout this lab.

## Before you start

- ☐ A lab administrator account with the Global Administrator or AI Administrator role.
- ☐ At least one Microsoft Agent 365 licence in the tenant, and a second user to act as a new owner.
- ☐ **Caldova_Project_Status_Reporting_Guide.docx:** Caldova’s status reporting rules. Optional knowledge for the agent.

## Exercise 1 — Prepare the lab environment (20 min)

**Scenario.** You’re Elena, and Caldova’s project managers need one agent that answers their status reporting questions, so you set it up.

### Step 1.1 — Confirm the Agent 365 licence

1. In the Microsoft 365 admin center (+++https://admin.microsoft.com+++), go to **Billing** > **Licenses**, open **Agent 365** (or **Microsoft Agent 365**), and confirm a licence is assigned to your lab administrator. If not, click **Assign licenses**, add your lab administrator, and click **Assign**.

    ![Agent 365 licence in Billing > Licenses](./media/image1.png)

> **Note:** Agent 365 features can take up to a few hours to appear after the licence is assigned. Agent 365 is evolving quickly; menu names in this lab may differ slightly in your tenant.

### Step 1.2 — Create Daniel as the second owner

1. In the browser, open a new window and navigate to +++https://entra.microsoft.com+++.

2. In the Entra admin center, select **Users** from the left navigation. Then select **New user** > **Create new user**.

    ![Users, then New user > Create new user](./media/image2.png)

3. Enter the following details, then select **Review + create**:
    - **User principal name:** +++danielprojectoffice+++
    - **Display name:** +++Daniel (Project Office)+++
    - **Password:** +++Passw$123+++

    ![The new user details](./media/image3.png)

    > **Note:** If another lab already created a user you can use as an owner, you can reuse it.

4. Select **Create**.

    ![Review the new user, then Create](./media/image4.png)

    ![The new user is created](./media/image5.png)

### Step 1.3 — Create the Caldova Project Status Agent

1. Open a new InPrivate window, browse to +++https://m365.cloud.microsoft/chat+++ and sign in with your lab administrator account.

    ![Microsoft 365 Copilot Chat](./media/image6.png)

2. In the left pane, select **Agents** > **New agent**.

    ![Agents, then New agent](./media/image7.png)

3. Click **Skip**.

    ![Select Skip](./media/image8.png)

4. On the **Configure** tab, enter the following details:
    - **Name:** +++Caldova Project Status Agent+++
    - **Description:** +++Answers project managers’ questions about Caldova’s project status reporting rules+++
    - **Instructions:** copy the text below.

    +++You help project managers at Caldova Consulting report project status in the same way.

    Use these rules to set a project's status:
    - On track: go-live slip is 7 days or fewer, and forecast cost is no more than 5% above the approved budget.
    - At risk: go-live slip is 8 to 30 days, or forecast cost is more than 5% and up to 10% above the approved budget.
    - Off track: go-live slip is more than 30 days, or forecast cost is more than 10% above the approved budget.
    - If the two measures give different results, use the worse one.

    Every status update needs five things: status, reason for the status, next milestone and date, top risk with its owner, and decisions made this week.

    Answer politely and keep answers short. Say when you do not know. You do not have access to live project data, so never give the status of a real project unless the user provides the figures.+++

    ![The agent's name, description and instructions on the Configure tab](./media/image9.png)

5. Under the **Knowledge** section, select **+ Add knowledge** > **Upload** to upload **Caldova_Project_Status_Reporting_Guide.docx**.

    ![Add knowledge, then Upload](./media/image10.png)

    ![The reporting guide uploaded as knowledge](./media/image11.png)

6. Click **Create** and wait until the agent is created.

    ![Select Create](./media/image12.png)

7. Select **Share**. In **Share “Caldova Project Status Agent”**, turn on **Org-wide sharing** for chat access.

    ![Select Share](./media/image13.png)

    ![Turn on Org-wide sharing](./media/image14.png)

> **Note:** If **New agent** is not available, Agent Builder is turned off or not licensed in your tenant. Use any agent already listed in **Microsoft 365 admin center** > **Agents** > **All agents** for the rest of the lab.

### Step 1.4 — Confirm the agent is in the registry

1. Navigate to the Microsoft 365 admin center (+++https://admin.microsoft.com+++), select **Agents** > **All agents** and confirm **Caldova Project Status Agent** appears in the **Registry** view.

    ![The agent in the Registry view](./media/image15.png)

> **Note:** New agents can take up to 30 minutes to appear in the admin center.

## Exercise 2 — Discover agents in the registry (15 min)

### Step 2.1 — Browse the registry

1. In the Microsoft 365 admin center, go to **Agents** > **All agents** and select the **Registry** view.

    ![The Registry view in All agents](./media/image16.png)

2. Use the **Platform** filter to show **Agent Builder in Microsoft 365 Copilot** agents, then the **Status** filter to show **Available** agents. Note how Microsoft agents, Agent Builder agents and Copilot Studio agents are listed.

    ![The Platform and Status filters](./media/image17.png)

3. Click **Export registry agents to Excel** (shown as **Export** in some tenants) and then select **Export** to download the full inventory.

    ![Export registry agents to Excel](./media/image18.png)

    ![Select Export](./media/image19.png)

### Step 2.2 — Review an agent’s details

1. Select **Caldova Project Status Agent**.

2. Review the **Details** tab: description, platform, publisher, Created by, Owner, creation date and capabilities.

    ![The agent's Details tab](./media/image20.png)

3. Review the other tabs, such as permissions, data sources, usage and risks, if shown.

## Exercise 3 — Govern agent ownership

**Scenario.** Every agent should have an accountable owner. Ownerless agents appear as a governance gap on the Agents overview. Elena builds Caldova’s agents, but Daniel is accountable for how the project office reports status, so he becomes the owner.

### Step 3.1 — Add an owner

1. On **Caldova Project Status Agent**, select the **Details** tab and click the user link next to **Owner**.

    ![The Owner link on the Details tab](./media/image21.png)

2. In the **Owners** pane, click **Add owner**, search for +++Daniel (Project Office)+++, and click **Add**.

    ![Add owner in the Owners pane](./media/image22.png)

    ![Search for Daniel (Project Office)](./media/image23.png)

    ![Daniel added as an owner](./media/image24.png)

> **Note:** Owners have equal rights. Groups can’t be owners.

### Step 3.2 — Assign a new owner

1. Select the agent and click **Assign new owner**, enter +++Daniel (Project Office)+++, and click **Assign**.

    ![Assign new owner](./media/image25.png)

    ![Enter Daniel (Project Office), then Assign](./media/image26.png)

    > **Important:** The new owner gets full edit and delete rights and previous owners lose access. Use this when an owner leaves the company, or when the builder hands an agent over to the business, as Elena does here.

2. Confirm **Owner** now shows **Daniel (Project Office)** only.

    ![The agent in the list after the owner change](./media/image27.png)

    ![Owner shows Daniel (Project Office) only](./media/image28.png)

## Exercise 4 — Control access and lifecycle

### Step 4.1 — Block and unblock the agent

1. Select **Caldova Project Status Agent** and click **Block**.

    ![Select Block](./media/image29.png)

2. In the **Block agent** pane, select the checkbox to block the agent, then select **Confirm**.

    ![The Block agent pane](./media/image30.png)

    ![The agent is blocked](./media/image31.png)

3. Navigate back to the **All agents** page and refresh to view the blocked agent.

    ![The blocked agent in All agents](./media/image32.png)

    > **Note:** Blocking can take a few minutes to take effect.

4. Select **Caldova Project Status Agent**, then click **Unblock** to unblock the agent.

    ![Select Unblock](./media/image33.png)

5. Select the **Unblock agent** checkbox and select **Confirm**.

    ![The Unblock agent pane](./media/image34.png)

    ![The agent is unblocked](./media/image35.png)

6. Refresh the **All agents** page again. **Caldova Project Status Agent** is now available.

    ![The agent is available again](./media/image36.png)

### Step 4.2 — Delete and restore the agent

1. Select the agent, click **Delete**, then click **Delete** again to confirm.

    ![Select Delete](./media/image37.png)

    ![Confirm the delete](./media/image38.png)

    ![The agent is deleted](./media/image39.png)

    > **Note:** This is a soft delete. Deleted agents can be restored for 30 days and the action is recorded in the audit log.

2. Select **View deleted agents**.

    ![Select View deleted agents](./media/image40.png)

3. Select **Caldova Project Status Agent** and select **Restore agent**.

    ![The deleted agent in the list](./media/image41.png)

    ![Select Restore agent](./media/image42.png)

4. Select **Restore** to confirm.

    ![Confirm the restore](./media/image43.png)

    ![The agent is restored](./media/image44.png)

### Step 4.3 — Review requests

1. Select the **Requests** tab. Review any agents users have requested, and the **Allow activation** status for agents that need admin approval.

    ![The Requests tab](./media/image45.png)

## Checkpoint

- ☐ An agent for Caldova’s project office, created and listed in the Agent Registry.
- ☐ The registry inventory exported and the agent details reviewed.
- ☐ Daniel added as an owner and then made the only owner.
- ☐ The agent blocked and unblocked.
- ☐ The agent deleted and restored.
- ☐ Agent requests reviewed.

## If you get stuck

| **Problem** | **What to do** |
|---|---|
| Agent 365 features don’t appear | They can take up to a few hours to appear after the licence is assigned. |
| New agent is not available | Agent Builder is turned off or not licensed in your tenant. Use any agent already listed in **Microsoft 365 admin center** > **Agents** > **All agents** for the rest of the lab. |
| The agent isn’t in the admin center | New agents can take up to 30 minutes to appear. |
| Blocking hasn’t taken effect | It can take a few minutes. |
| Menu names look different | Agent 365 is evolving quickly. Menu names can differ slightly in your tenant. |

## Key takeaways

- **The registry is the inventory.** It lists every agent in your organization.
- **Every agent should have an accountable owner.** Ownerless agents appear as a governance gap.
- **Add and assign differ.** Added owners have equal rights; assigning a new owner removes previous owners’ access.
- **Delete is a soft delete.** Deleted agents can be restored for 30 days.

## Clean-up

- ☐ Delete **Caldova Project Status Agent** and the user **danielprojectoffice** if they aren’t needed by other labs today.
